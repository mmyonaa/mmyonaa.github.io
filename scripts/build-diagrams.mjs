// scripts/diagrams/*.html 의 그림을 찍어 public/projects/ 에 webp 로 둔다.
// 한 그림마다 국문·영문 × 다크·라이트 4벌 — 파일명 규칙은 사이트와 같다(기본 = 국문·다크, '-en', '-light').
// 사용: node scripts/build-diagrams.mjs  (cwebp 필요 · Chrome 경로는 CHROME_BIN)
// 찍은 뒤 크기가 바뀌었으면 node scripts/image-dims.mjs 를 다시 돌린다.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { CHROME_BIN } from './lib/html-to-pdf.mjs'

const root = resolve(import.meta.dirname, '..')
// [원본 HTML, d 값, 결과 파일(확장자 앞까지)] — 800×550 을 2배로 찍어 1600×1100(히어로 16:11)
const targets = [
  ['scripts/diagrams/ai-workspace.html', 1, 'public/projects/ai-workspace/ai-workspace-cycle'],
  ['scripts/diagrams/ai-workspace.html', 2, 'public/projects/ai-workspace/ai-workspace-tokens'],
]

const tmp = mkdtempSync(join(tmpdir(), 'diagrams-'))
try {
  for (const [html, d, out] of targets) {
    for (const lang of ['ko', 'en']) {
      for (const theme of ['dark', 'light']) {
        const png = join(tmp, 'shot.png')
        const url = `${pathToFileURL(resolve(root, html))}?d=${d}&lang=${lang}&theme=${theme}`
        execFileSync(
          CHROME_BIN,
          ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
            '--force-device-scale-factor=2', '--window-size=800,550', '--virtual-time-budget=3000',
            `--screenshot=${png}`, url],
          { stdio: 'ignore' },
        )
        const file = `${out}${lang === 'en' ? '-en' : ''}${theme === 'light' ? '-light' : ''}.webp`
        execFileSync('cwebp', ['-quiet', '-lossless', png, '-o', resolve(root, file)])
        console.log('webp →', file)
      }
    }
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
