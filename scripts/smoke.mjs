/* Headless end-to-end smoke test: drives the real app in a browser.
   Usage: node scripts/smoke.mjs [screenshot-dir]  (dev server must be running) */
import puppeteer from 'puppeteer-core'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const APP_URL = 'http://localhost:5173'
const shotDir = process.argv[2] ?? '.'
const browserPath = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find(existsSync)

if (!browserPath) {
  console.error('No Edge/Chrome found for the smoke test.')
  process.exit(1)
}

const problems = []
const shot = (page, name) => page.screenshot({ path: join(shotDir, name) })
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: 'new',
  args: ['--window-size=1440,900'],
  defaultViewport: { width: 1440, height: 900 },
})

try {
  const page = await browser.newPage()
  page.on('pageerror', (err) => problems.push(`pageerror: ${err.message}`))
  page.on('console', (msg) => {
    if (msg.type() === 'error') problems.push(`console.error: ${msg.text()}`)
  })

  console.log('1. Loading the quest map…')
  await page.goto(APP_URL, { waitUntil: 'networkidle2', timeout: 30000 })
  await page.waitForSelector('.map-label', { timeout: 20000 })
  await sleep(1200) // let the 3D scene settle
  await shot(page, 'smoke-1-map.png')

  console.log('2. Opening the First Steps skill…')
  await page.click('.map-label[data-skill-id="first-steps"]')
  await page.waitForSelector('.skill-panel .exercise-row', { timeout: 5000 })
  await shot(page, 'smoke-2-skill-panel.png')

  console.log('2b. Reading the Scroll…')
  await page.click('.lesson-row')
  await page.waitForSelector('.lesson-body', { timeout: 5000 })
  await shot(page, 'smoke-7-lesson.png')
  await page.click('.tome-lesson .btn-quiet')
  await page.waitForSelector('.skill-panel .exercise-row', { timeout: 5000 })

  console.log('3. Passing the first riddle (MCQ)…')
  await page.click('.exercise-list li:first-child .exercise-row')
  await page.waitForSelector('.mcq-option', { timeout: 5000 })
  await page.click('.mcq-options li:first-child .mcq-option')
  await page.click('.bench-actions .btn-primary, .mcq-exercise .btn-primary')
  await page.waitForSelector('.tome-pass', { timeout: 5000 })
  const mcqPassText = await page.$eval('.tome-pass-text', (el) => el.textContent)
  console.log(`   → ${mcqPassText.trim()}`)
  if (!mcqPassText.includes('+10 XP')) problems.push(`MCQ pass footer missing +10 XP: "${mcqPassText}"`)
  await shot(page, 'smoke-3-mcq-pass.png')

  console.log('4. Advancing to the code trial…')
  await page.click('.tome-pass .btn-primary')
  await page.waitForSelector('.cm-content', { timeout: 5000 })

  console.log('5. Writing code and running it in the sandbox worker…')
  await page.click('.cm-content')
  await page.keyboard.down('Control')
  await page.keyboard.press('KeyA')
  await page.keyboard.up('Control')
  await page.keyboard.type('console.log("Hello, world!");')
  await page.click('.bench-actions .btn-primary')
  await page.waitForSelector('.tome-pass', { timeout: 10000 })
  const codePassText = await page.$eval('.tome-pass-text', (el) => el.textContent)
  console.log(`   → ${codePassText.trim()}`)
  if (!codePassText.includes('+20 XP')) problems.push(`Code pass footer missing +20 XP: "${codePassText}"`)
  await shot(page, 'smoke-4-code-pass.png')

  const hudLabel = await page.$eval('.hud-xp-label', (el) => el.textContent)
  console.log(`6. HUD reads: ${hudLabel.trim()}`)
  if (!hudLabel.includes('30 / 100')) problems.push(`HUD XP unexpected: "${hudLabel}"`)

  console.log('7. Checking the timeout guard with an infinite loop…')
  await page.click('.tome-pass .btn-primary') // next: Echoes in the Hall
  await page.waitForSelector('.cm-content', { timeout: 5000 })
  await page.click('.cm-content')
  await page.keyboard.down('Control')
  await page.keyboard.press('KeyA')
  await page.keyboard.up('Control')
  await page.keyboard.type('while (true) {}')
  await page.click('.bench-actions .btn-primary')
  await page.waitForSelector('.run-error', { timeout: 10000 })
  const errText = await page.$eval('.run-error pre', (el) => el.textContent)
  console.log(`   → runner says: ${errText.trim().slice(0, 80)}…`)
  if (!errText.includes('infinite loop')) problems.push(`Timeout message unexpected: "${errText}"`)
  await shot(page, 'smoke-5-timeout.png')

  console.log('8. Reloading — progress must survive…')
  await page.reload({ waitUntil: 'networkidle2' })
  await page.waitForSelector('.hud-xp-label', { timeout: 20000 })
  const hudAfterReload = await page.$eval('.hud-xp-label', (el) => el.textContent)
  console.log(`   → HUD after reload: ${hudAfterReload.trim()}`)
  if (!hudAfterReload.includes('30 / 100')) problems.push(`Progress lost on reload: "${hudAfterReload}"`)

  console.log('9. Admin view: browsing the locked Final Gate…')
  await page.waitForSelector('.map-label', { timeout: 20000 })
  await new Promise((r) => setTimeout(r, 800))
  await page.click('.admin-toggle')
  await page.waitForSelector('.admin-chip', { timeout: 5000 })
  await page.click('.map-label[data-skill-id="capstone"]')
  await page.waitForSelector('.skill-panel .exercise-row', { timeout: 5000 })
  await page.click('.exercise-list li:first-child .exercise-row')
  await page.waitForSelector('.cm-content', { timeout: 5000 })
  await shot(page, 'smoke-6-admin.png')
  const hudInAdmin = await page.$eval('.hud-xp-label', (el) => el.textContent)
  if (!hudInAdmin.includes('30 / 100')) problems.push(`Admin browsing changed XP: "${hudInAdmin}"`)

  console.log('10. The Ford of Three Ways renders…')
  await page.click('.tome .tome-header .btn-quiet')
  await page.click('.map-label[data-skill-id="conditionals"]')
  await page.waitForSelector('.skill-panel .exercise-row', { timeout: 5000 })
  await page.click('.exercise-list li:last-child .exercise-row')
  await page.waitForSelector('.setpiece-stage canvas', { timeout: 8000 })
  await sleep(900)
  await shot(page, 'smoke-8-ford.png')
} catch (err) {
  problems.push(`FATAL: ${err.message}`)
} finally {
  await browser.close()
}

if (problems.length > 0) {
  console.error('\nSMOKE TEST PROBLEMS:')
  for (const p of problems) console.error(` - ${p}`)
  process.exit(1)
}
console.log('\nSmoke test passed: map, panel, MCQ pass, code pass, XP, and the timeout guard all work.')
