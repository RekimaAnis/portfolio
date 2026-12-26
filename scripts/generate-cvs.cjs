// Run from the repository root with playwright-core and Chromium installed.
const { chromium } = require('playwright-core')
const { mkdir } = require('node:fs/promises')

async function generate() {
  const { createServer } = await import('vite')
  const server = await createServer({ server: { host: '127.0.0.1', port: 0, watch: { ignored: ['**/public/cv/**'] } } })
  await server.listen()
  const origin = server.resolvedUrls.local[0]
  let browser
  try {
    browser = await chromium.launch({ channel: 'chromium' })
    const page = await browser.newPage()
    await page.route('https://**', route => route.abort())
    await page.goto(origin)
    const urls = await page.evaluate(async () => {
      const { contracts, domains, profileUrl } = await import('/src/profiles.js')
      return Object.keys(contracts).flatMap(mode => Object.keys(domains).flatMap(field =>
        [false, true].map(en => profileUrl(mode, field, en))))
    })
    await mkdir('public/cv', { recursive: true })
    for (const url of urls) {
      await page.goto(origin + url + '&cv')
      const file = await page.locator('.resume').getAttribute('data-file')
      await page.addStyleTag({ path: 'scripts/resume.css' })
      await page.pdf({ path: 'public/cv/' + file, format: 'A4', printBackground: true })
      console.log(file)
    }
  } finally {
    await browser?.close()
    await server.close()
  }
}
generate().catch(error => { console.error(error); process.exitCode = 1 })
