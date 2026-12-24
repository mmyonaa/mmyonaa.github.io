// 사이트가 쓰는 서체(IBM Plex Sans KR · IBM Plex Mono)를 IBM 공식 배포 패키지에서 받아
// public/fonts/ 에 두고 src/fonts.css 에 @font-face 를 생성한다. 폰트 파일은 저장소에 들어가므로
// 보통 다시 돌릴 일은 없다.
// 사용: node scripts/fetch-fonts.mjs
//
// 공식 패키지는 서체를 글자 묶음별 조각(woff2 + unicode-range)으로도 배포한다. 그 조각을 고치지 않고
// 그대로 싣는다 — OFL 의 예약 서체명("Plex") 조건 때문에 직접 서브셋하지 않는다.
// 브라우저는 화면에 나온 글자가 든 조각만 받는다.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const CDN = 'https://cdn.jsdelivr.net/npm'
const SOURCES = [
  {
    family: 'IBM Plex Sans KR',
    pkg: '@ibm/plex-sans-kr@1.1.0',
    dir: 'fonts/split/woff2/hinted',
    // 굵기는 셋만 싣는다. 300 은 400 으로, 700 은 600 으로 그려진다
    styles: { Regular: 400, Medium: 500, SemiBold: 600 },
    // 한글은 KS X 1001 상용 2,350자가 든 조각만 싣는다. 그 밖의 드문 글자는 시스템 서체로 그려지므로,
    // 콘텐츠에 드문 글자를 넣었다면 사이트에서 확인한다
    keep: (cps) => cps.some((c) => WANTED.has(c)),
  },
  {
    family: 'IBM Plex Mono',
    pkg: '@ibm/plex-mono@2.5.0',
    dir: 'fonts/split/woff2',
    styles: { Regular: 400, Medium: 500 },
    keep: (_cps, file) => /-(Latin1|Latin2|Pi)\.woff2$/.test(file),
  },
]

// 싣기로 한 글자: 라틴·문장부호·화살표·CJK 기호 + KS X 1001 한글
const WANTED = new Set()
for (const [a, b] of [[0x20, 0x17f], [0x2000, 0x206f], [0x2190, 0x21ff], [0x2200, 0x22ff], [0x3000, 0x303f]])
  for (let c = a; c <= b; c++) WANTED.add(c)
const eucKr = new TextDecoder('euc-kr')
for (let hi = 0xb0; hi <= 0xc8; hi++)
  for (let lo = 0xa1; lo <= 0xfe; lo++) WANTED.add(eucKr.decode(Uint8Array.of(hi, lo)).codePointAt(0))

// 'U+AC00-AC0F, U+AC11' → 코드포인트 배열
function expand(range) {
  const out = []
  for (const part of range.split(',')) {
    const [a, b = a] = part.trim().replace(/^U\+/i, '').split('-').map((h) => parseInt(h, 16))
    for (let c = a; c <= b; c++) out.push(c)
  }
  return out
}

async function get(url, as = 'text') {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url} → ${res.status}`)
  return as === 'text' ? res.text() : Buffer.from(await res.arrayBuffer())
}

const root = resolve(import.meta.dirname, '..')
const outDir = resolve(root, 'public/fonts')
mkdirSync(outDir, { recursive: true })
for (const f of readdirSync(outDir)) rmSync(resolve(outDir, f)) // 지난 서체 파일이 남지 않게 비우고 시작

let out = '/* 자가 호스팅 서체 — scripts/fetch-fonts.mjs 가 생성. 직접 고치지 않는다. */\n'
let faces = 0
let bytes = 0
for (const { family, pkg, dir, styles, keep } of SOURCES) {
  for (const [style, weight] of Object.entries(styles)) {
    const base = `${CDN}/${pkg}/${dir}`
    const css = await get(`${base}/${family.replace(/\s+/g, '')}-${style}.css`)
    const jobs = []
    for (const [, body] of css.matchAll(/@font-face\s*\{([^}]+)\}/g)) {
      const file = body.match(/url\("?([^")]+\.woff2)"?\)/)[1]
      const range = body.match(/unicode-range:\s*([^;}]+)/)[1].trim().replace(/\s+/g, ' ')
      if (!keep(expand(range), file)) continue
      jobs.push({ file, range })
    }
    // 조각이 많아 여러 개씩 받는다
    for (let i = 0; i < jobs.length; i += 12) {
      await Promise.all(
        jobs.slice(i, i + 12).map(async ({ file }) => {
          const buf = await get(`${base}/${file}`, 'buffer')
          writeFileSync(resolve(outDir, file), buf)
          bytes += buf.length
        }),
      )
    }
    for (const { file, range } of jobs)
      out += `@font-face {\n  font-family: '${family}';\n  font-style: normal;\n  font-weight: ${weight};\n  font-display: swap;\n  src: url('/fonts/${file}') format('woff2');\n  unicode-range: ${range};\n}\n`
    faces += jobs.length
    console.log(`${family} ${weight}: ${jobs.length} files`)
  }
}
// OFL — 서체 파일과 함께 배포해야 한다(두 패키지의 라이선스 문서는 같다)
writeFileSync(resolve(outDir, 'LICENSE-IBMPlex.txt'), await get(`${CDN}/${SOURCES[0].pkg}/LICENSE.txt`, 'buffer'))

writeFileSync(resolve(root, 'src/fonts.css'), out)
console.log(`${faces} faces · ${(bytes / 1024).toFixed(0)} KB → public/fonts, src/fonts.css`)
