// Run from the repository root with playwright-core and Chromium installed.
const { chromium } = require('playwright-core')
const { mkdir, readFile, writeFile } = require('node:fs/promises')
const { join } = require('node:path')

const output = process.argv[2] || 'public/cv'
const fontDir = process.env.CALIBRI_DIR || (process.platform === 'win32'
  ? join(process.env.WINDIR, 'Fonts')
  : '/mnt/c/Windows/Fonts')

// Only the browser used for printing receives these local font files.
async function loadFonts(page, origin) {
  for (const file of ['calibri.ttf', 'calibrib.ttf']) {
    const body = await readFile(join(fontDir, file))
    await page.route(origin + file, route => route.fulfill({ contentType: 'font/ttf', body }))
  }
}

async function generate() {
  const { createServer } = await import('vite')
  const server = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, watch: null } })
  let browser
  try {
    await server.listen()
    const origin = server.resolvedUrls.local[0]
    browser = await chromium.launch({ channel: 'chromium' })
    const page = await browser.newPage()
    await page.emulateMedia({ media: 'print' })
    await page.route('https://**', route => route.abort())
    await loadFonts(page, origin)
    await page.goto(origin + '?cv', { waitUntil: 'domcontentloaded' })
    const urls = await page.evaluate(async () => {
      const { contracts, domains, profileUrl } = await import('/src/profiles.js')
      return Object.keys(contracts).flatMap(mode => Object.keys(domains).flatMap(field =>
        [false, true].map(en => profileUrl(mode, field, en))))
    })
    await mkdir(output, { recursive: true })
    const documents = new Map()
    for (const url of urls) {
      await page.goto(origin + url + '&cv', { waitUntil: 'domcontentloaded' })
      const file = await page.locator('.resume').getAttribute('data-file')
      await page.addStyleTag({ content: `
        @font-face { font-family: Calibri; font-weight: 400; src: url('/calibri.ttf'); }
        @font-face { font-family: Calibri; font-weight: 700; src: url('/calibrib.ttf'); }
      ` })
      const fits = await page.locator('.resume').evaluate(async resume => {
        await Promise.all([
          document.fonts.load('400 10pt Calibri'),
          document.fonts.load('700 10pt Calibri'),
          resume.querySelector('img').decode(),
        ])
        await document.fonts.ready
        const pageHeight = Math.ceil(resume.getBoundingClientRect().width * 297 / 210)
        return resume.scrollHeight <= pageHeight && resume.scrollWidth <= resume.clientWidth
      })
      if (!fits) throw new Error(`${file} dépasse les dimensions d’une page A4.`)
      const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true })
      documents.set(file, pdf)
      console.log(file)
    }
    for (const [file, pdf] of documents) await writeFile(join(output, file), pdf)
  } finally {
    await browser?.close()
    await server.close()
  }
}
generate().catch(error => { console.error(error); process.exitCode = 1 })
