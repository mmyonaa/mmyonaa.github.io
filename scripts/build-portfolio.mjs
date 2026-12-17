// 포트폴리오 PDF 생성 — src/content 의 프로젝트 데이터로 인쇄용 HTML(docs/portfolio.html)을
// 만들고, 헤드리스 크롬으로 public/portfolio-ko.pdf 를 뽑습니다.
// (이력서 PDF 는 손으로 조판한 docs/resume.html 을 사용 — 그쪽은 build-resume.mjs / `pnpm resume:pdf` 담당.)
//
//   pnpm portfolio:pdf            # ko
//   pnpm portfolio:pdf -- --lang=en
//   pnpm portfolio:pdf -- --all   # 프로젝트 전부를 상세로 (public/portfolio-<lang>-full.pdf)
//
// 기본 판은 대표 프로젝트만 상세히 싣고 나머지는 한 쪽 목록으로 묶습니다.
// 읽는 사람이 첫 쪽에서 대표 작업을 보게 하기 위해서이며, 전체 상세는 사이트가 맡습니다.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { CHROME_BIN, renderPdfs } from './lib/html-to-pdf.mjs'
import { portfolioExplainers, explainerStyles } from './lib/portfolio-explainers.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const lang = (process.argv.find((a) => a.startsWith('--lang=')) || '--lang=ko').slice(7)
const full = process.argv.includes('--all')
const CHROME = CHROME_BIN
const SITE_URL = 'https://mmyonaa.github.io'

// eSIM 세 프로젝트가 함께 쓰는 구조도의 캡션·설명 — 구조도와 첫 쪽 카드가 같은 문장을 씁니다.
const esimShared =
  lang === 'en'
    ? {
        caption: 'Shared eSIM architecture — sales service, kiosk, and admin',
        note: 'The online service and kiosks sell products supplied through a shared backend. The admin manages products, inventory, orders, and settlement for both channels.',
      }
    : {
        caption: 'eSIM 판매 서비스·키오스크·어드민 공통 구조',
        note: '온라인 판매 서비스와 키오스크가 공유 백엔드를 통해 상품을 판매하고, 어드민에서 두 채널의 상품·재고·주문·정산을 관리합니다.',
      }

// 상세로 싣는 대표 프로젝트. 한 묶음이 프로젝트 여러 개면 번호를 03-1, 03-2 … 로 매깁니다.
// 묶음의 title·period·team·description 은 첫 쪽 카드에만 쓰이고, 생략하면 첫 프로젝트 값을 씁니다.
const FEATURED = [
  { slugs: ['siem-ai'] },
  { slugs: ['siem-web'] },
  {
    slugs: ['esim-service', 'esim-kiosk', 'esim-admin'],
    title: lang === 'en' ? 'Global eSIM Platform · Sales Service, Kiosk, and Admin' : '글로벌 eSIM 플랫폼 · 판매 서비스·키오스크·어드민',
    period: '2023.11 – 2025.05',
    team:
      lang === 'en'
        ? 'Team · led the frontend and kiosk web app · core contributor on admin & middleware'
        : '팀 협업 · 프론트엔드·키오스크 웹 주도 · 어드민·미들웨어 핵심 기여',
    description: esimShared.note,
    statsFrom: 'esim-kiosk',
  },
  { slugs: ['ai-workspace'] },
]

const t =
  lang === 'en'
    ? {
        docTitle: 'Portfolio',
        contents: 'Contents',
        overview: 'Overview',
        metrics: 'Key metrics',
        highlights: 'Highlights',
        techNotes: 'Technical notes',
        qa: 'QA & Testing',
        screens: 'Screens',
        architecture: 'Architecture',
        links: 'Links',
        page: 'Portfolio',
        featured: 'Featured projects',
        others: 'Other projects',
        othersDesc: 'Full write-ups and screens for these projects are on the portfolio site.',
        skills: 'Skills',
      }
    : {
        docTitle: '포트폴리오',
        contents: '목차',
        overview: '개요',
        metrics: '주요 지표',
        highlights: '핵심 기여',
        techNotes: '구현과 문제 해결',
        qa: 'QA · 테스트',
        screens: '화면',
        architecture: '아키텍처',
        links: '링크',
        page: '포트폴리오',
        featured: '대표 프로젝트',
        others: '그 밖의 프로젝트',
        othersDesc: '아래 프로젝트의 상세 설명과 화면은 포트폴리오 사이트에서 볼 수 있습니다.',
        skills: '기술',
      }

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

// docs/ 기준 상대 경로. 파일이 없으면 제외 (비공개 이미지 등).
// 원본 PNG 를 그대로 넣으면 PDF 가 10MB 를 넘어가서, sips 로 축소한 JPEG 캐시를 참조합니다.
const CACHE = resolve(root, 'docs/.print-cache')
mkdirSync(CACHE, { recursive: true })

function asset(p) {
  // 인쇄물은 흰 바탕이므로 라이트 변형(-light)이 있으면 그쪽을 씁니다.
  // 다이어그램 기본 파일은 다크 테마용이라 종이에서 검게 찍힙니다.
  // 글자가 든 그림은 영문판에서 '-en' 변형을 먼저 고릅니다.
  if (lang === 'en') {
    const en = p.replace(/(\.\w+)$/, '-en$1')
    if (existsSync(resolve(root, 'public', en.replace(/^\//, '')))) p = en
  }
  const light = p.replace(/(\.\w+)$/, '-light$1')
  if (existsSync(resolve(root, 'public', light.replace(/^\//, '')))) p = light
  const src = resolve(root, 'public', p.replace(/^\//, ''))
  if (!existsSync(src)) return null
  const name = p.replace(/^\//, '').replace(/\//g, '_').replace(/\.\w+$/, '.jpg')
  const out = resolve(CACHE, name)
  const fresh = existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs
  if (!fresh) {
    try {
      execFileSync(
        'sips',
        ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', '-Z', '1400', src, '--out', out],
        { stdio: 'ignore' },
      )
    } catch {
      return `../public${p}` // sips 없으면 원본 사용
    }
  }
  return `.print-cache/${basename(out)}`
}

// 캡처의 가로/세로 비를 재서 세로형(스마트폰·키오스크 화면)인지 판단합니다.
// 세로형은 한 줄에 둘만 놓으면 좌우가 비어 쪽수만 늘어나므로 네 개씩 채웁니다.
const arCache = new Map()
function aspect(p) {
  if (arCache.has(p)) return arCache.get(p)
  const src = resolve(root, 'public', p.replace(/^\//, ''))
  let ar = null
  try {
    const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', src], {
      encoding: 'utf8',
    })
    const w = +(out.match(/pixelWidth: (\d+)/) || [])[1]
    const h = +(out.match(/pixelHeight: (\d+)/) || [])[1]
    if (w && h) ar = w / h
  } catch {
    /* sips 없으면 판단 포기 — 기본(2열) 레이아웃 */
  }
  arCache.set(p, ar)
  return ar
}

function isTall(images) {
  const ars = (images || []).map(aspect).filter((a) => a)
  if (!ars.length) return false
  return ars.reduce((a, b) => a + b, 0) / ars.length < 0.8
}

function figure(src, caption, cls = '') {
  return `<figure class="shot ${cls}">
            <img src="${src}" alt="" />
            ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}
          </figure>`
}

function projectLinks(p) {
  return [
    p.link && { label: 'Live', url: p.link },
    p.repo && { label: 'Repository', url: p.repo },
    p.apiDocs && { label: 'API Docs', url: p.apiDocs },
    p.board && { label: 'Board', url: p.board },
    p.releases && { label: 'Releases', url: p.releases },
    ...(p.related || []),
  ].filter(Boolean)
}

const statList = (stats) =>
  `<ul class="stats">${stats.map((s) => `<li><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`).join('')}</ul>`

// 첫 쪽의 대표 프로젝트 카드 — 제목·역할·한 줄 설명·지표와 상세가 시작하는 쪽 번호.
function featuredCard(g, bySlug) {
  const first = bySlug[g.slugs[0]]
  const source = bySlug[g.statsFrom || g.slugs[0]]
  const stats = (source.stats || []).slice(0, 3)
  return `<li class="feat">
            <div class="feat__no">${g.no}</div>
            <div class="feat__main">
              <div class="feat__head">
                <a class="feat__title" href="#project-${esc(first.slug)}">${esc(g.title || first.title)}</a>
                <span class="toc__page" data-project="project-${esc(first.slug)}"></span>
              </div>
              <div class="feat__meta">${[g.period || first.period, g.team || first.team].filter(Boolean).map(esc).join(' · ')}</div>
              <p class="feat__desc">${esc(g.description || first.description)}</p>
              ${stats.length ? statList(stats) : ''}
            </div>
          </li>`
}

// 상세로 싣지 않는 프로젝트를 한 쪽 목록으로 — 기간·역할·한 줄 설명·지표·링크만.
function othersSection(list, no) {
  const item = (p) => {
    const facts = [
      ...(p.stats || []).slice(0, 3).map((s) => `${esc(s.value)} ${esc(s.label)}`),
      ...projectLinks(p).slice(0, 2).map((l) => `${esc(l.label)} <a href="${esc(l.url)}">${esc(l.url.replace(/^https?:\/\//, ''))}</a>`),
    ]
    return `<div class="note other">
              <div class="other__head"><span class="note__title">${esc(p.title)}</span><span class="other__period">${esc(p.period)}</span></div>
              <div class="other__meta">${[p.team, p.status].filter(Boolean).map(esc).join(' · ')}</div>
              <p class="note__body">${esc(p.description)}</p>
              ${facts.length ? `<div class="other__facts">${facts.join(' · ')}</div>` : ''}
            </div>`
  }
  return `
    <section class="proj" id="project-others" data-title="${esc(t.others)}" data-number="${no}">
      <header class="proj__head">
        <div class="proj__no">${no}</div>
        <div class="proj__headmain">
          <h2 class="proj__title">${esc(t.others)}</h2>
          <p class="proj__desc">${esc(t.othersDesc)} <a class="other__site" href="${SITE_URL}">${SITE_URL.replace(/^https?:\/\//, '')}</a></p>
        </div>
      </header>
      <div class="block">${list.map(item).join('')}</div>
    </section>`
}

function projectSection(p, no) {
  const shots = (p.images || []).map(asset).filter(Boolean).slice(0, 4)
  // eSIM 전체 구조도는 판매 서비스에 한 번만 싣고 다른 두 프로젝트에서 참조합니다.
  const sharedArchitecture = ['esim-kiosk', 'esim-admin'].includes(p.slug)
  const archs = (sharedArchitecture ? [] : p.architectureImages || []).map(asset).filter(Boolean).slice(0, 2)
  const links = projectLinks(p)

  const block = (title, inner, cls = '') =>
    inner ? `<div class="block ${cls}"><h3 class="block__title">${title}</h3>${inner}</div>` : ''

  return `
    <section class="proj" id="project-${esc(p.slug)}" data-title="${esc(p.title)}" data-number="${no}">
      <header class="proj__head">
        <div class="proj__no">${no}</div>
        <div class="proj__headmain">
          <h2 class="proj__title">${esc(p.title)}</h2>
          <div class="proj__period">${esc(p.period)}</div>
          <div class="proj__meta">${[p.team, p.status].filter(Boolean).map(esc).join(' · ')}</div>
          <p class="proj__desc">${esc(p.description)}</p>
          <ul class="tags">${(p.tags || []).map((tg) => `<li>${esc(tg)}</li>`).join('')}</ul>
          ${links.length ? `<ul class="project-links">${links.map(l => `<li><span>${esc(l.label)}</span> <a href="${esc(l.url)}">${esc(l.url)}</a></li>`).join('')}</ul>` : ''}
          ${p.mediaNote ? `<p class="muted">${esc(p.mediaNote)}</p>` : ''}
        </div>
      </header>

      ${block(t.overview,
        (p.overview || []).map((x) => `<p class="para">${esc(x)}</p>`).join('') +
        (sharedArchitecture ? `<p class="page-reference">${lang === 'en' ? 'Shared eSIM platform architecture: page ' : 'eSIM 플랫폼 공통 구조도: '}<span data-page-target="architecture-esim-service">00</span>${lang === 'en' ? '.' : '쪽 참고.'}</p>` : ''),
      )}

      ${block(
        t.metrics,
        p.stats?.length
          ? statList(p.stats) +
            (p.statsNote ? `<p class="stats-note">${esc(p.statsNote)}</p>` : '')
          : '',
        'metrics',
      )}

      ${block(
        t.screens,
        shots.length
          ? `<div class="shots${isTall(p.images) ? ' shots--tall' : ''}">${shots
              .map((s) => figure(s, '', p.slug === 'bk-theater' ? 'shot--overview' : ''))
              .join('')}</div>` +
              (p.imageNote ? `<p class="muted">${esc(p.imageNote)}</p>` : '')
          : '',
      )}

      ${block(
        t.highlights,
        (p.highlights || []).length
          ? `<ul class="bullets">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`
          : '',
      )}

      ${block(
        t.techNotes,
        (p.techNotes || []).length
          ? (p.techNotes || [])
              .map(
                (n) =>
                  `<div class="note"><div class="note__title">${esc(n.title)}</div><p class="note__body">${esc(n.body)}</p></div>`,
              )
              .join('')
          : '',
      )}

      ${block(
        t.qa,
        p.qa
          ? `<ul class="stats">${(p.qa.stats || [])
              .map((s) => `<li><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`)
              .join('')}</ul>` +
              (p.qa.findings || [])
                .map(
                  (f) =>
                    `<div class="note"><div class="note__title">${esc(f.title)}</div><p class="note__body">${esc(f.body)}</p></div>`,
                )
                .join('') +
              (p.qa.note ? `<p class="muted">${esc(p.qa.note)}</p>` : '')
          : '',
      )}

      ${portfolioExplainers(p.slug, lang, esc)}

      ${block(
        t.architecture,
        archs.length
          ? archs
              .map((s, ai) => {
                const commonEsim = p.slug === 'esim-service' && ai === 0
                const caption = commonEsim ? esimShared.caption : (p.architectureCaptions || [])[ai]
                const note = commonEsim ? esimShared.note : (p.architectureNotes || [])[ai]
                return (
                  `<div class="arch"${ai === 0 ? ` id="architecture-${esc(p.slug)}"` : ''}>` +
                  figure(s, caption, p.slug === 'bk-theater' ? 'shot--wide shot--compact' : 'shot--wide') +
                  (note ? `<p class="para">${esc(note)}</p>` : '') +
                  `</div>`
                )
              })
              .join('')
          : '',
      )}

    </section>`
}

function html(content) {
  const { profile, contacts, skills, projects } = content
  const pad = (n) => String(n).padStart(2, '0')
  const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]))
  // 상세로 싣는 순서와 번호. --all 이면 콘텐츠 순서 그대로 전부.
  const groups = (full ? projects.map((p) => ({ slugs: [p.slug] })) : FEATURED).map((g, i) => ({ ...g, no: pad(i + 1) }))
  const detailed = groups.flatMap((g) =>
    g.slugs.map((slug, k) => ({ p: bySlug[slug], no: g.slugs.length > 1 ? `${g.no}-${k + 1}` : g.no })),
  )
  const shown = new Set(detailed.map((d) => d.p.slug))
  const others = projects.filter((p) => !shown.has(p.slug))
  const skillsBlock = `<div class="cover__skills">${skills
    .map(
      (s) =>
        `<div class="skillgroup"><div class="skillgroup__cat">${esc(s.category)}</div><div class="skillgroup__items">${esc(s.items.join(' · '))}</div></div>`,
    )
    .join('')}</div>`
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <title>${esc(profile.name)} · ${t.docTitle}</title>
    <style>
      ${explainerStyles}
      :root {
        --bg: #ffffff;
        --text: #1a1a1e;
        --dim: #55555d;
        --faint: #8a8992;
        --line: #e3e0d8;
        --gold: #9a7400;
        --sans: -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
        --mono: ui-monospace, monospace;
      }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html { font-family: var(--sans); color: var(--text); background: #7a7a7a; }
      @page { size: A4; margin: 14mm 13mm; }

      .sheet { width: 184mm; margin: 12mm auto; background: var(--bg); }

      /* ---------- 표지 ---------- */
      .cover { min-height: 250mm; display: flex; flex-direction: column; }
      .cover__kicker { font-family: var(--mono); font-size: 11px; letter-spacing: .18em; color: var(--gold); text-transform: uppercase; }
      .cover__title { margin-top: 10px; font-size: 46px; font-weight: 800; letter-spacing: -.02em; line-height: 1.05; }
      .cover__name { margin-top: 14px; font-size: 17px; font-weight: 700; }
      .cover__role { margin-top: 3px; font-size: 12px; color: var(--dim); }
      .cover__tagline { margin-top: 10px; max-width: 130mm; font-size: 12px; line-height: 1.6; color: var(--dim); word-break: keep-all; }
      .cover__contact { margin-top: 14px; display: flex; flex-wrap: wrap; gap: 4px 16px; font-family: var(--mono); font-size: 10px; color: var(--dim); }
      .cover__skills { margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--line); display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 18px; }
      .skillgroup__cat { font-family: var(--mono); font-size: 9.5px; letter-spacing: .1em; color: var(--gold); text-transform: uppercase; }
      .skillgroup__items { margin-top: 4px; font-size: 10.5px; line-height: 1.5; color: var(--dim); }

      .toc { margin-top: 22px; padding-top: 14px; border-top: 2px solid var(--text); }
      .toc__title { font-size: 13px; font-weight: 800; letter-spacing: .04em; }
      .toc__list { margin-top: 10px; list-style: none; }
      .toc__list li { display: flex; align-items: baseline; gap: 8px; padding: 5px 0; border-bottom: 1px dotted var(--line); font-size: 11px; }
      .toc__no { font-family: var(--mono); font-size: 9.5px; color: var(--gold); width: 20px; flex-shrink: 0; }
      .toc__name { font-weight: 600; }
      .toc__period { margin-left: auto; font-family: var(--mono); font-size: 9.5px; color: var(--faint); white-space: nowrap; }

      /* ---------- 첫 쪽 대표 프로젝트 · 그 밖의 프로젝트 ---------- */
      .feats { margin-top: 4px; list-style: none; }
      .feat { display: flex; gap: 10px; padding: 9px 0; border-bottom: 1px solid var(--line); }
      .feat__no { font-family: var(--mono); font-size: 10px; font-weight: 700; color: var(--gold); padding-top: 2px; width: 18px; flex-shrink: 0; }
      .feat__main { flex: 1; min-width: 0; }
      .feat__head { display: flex; align-items: baseline; gap: 8px; }
      .feat__title { font-size: 13px; font-weight: 800; letter-spacing: -.01em; }
      .feat__meta { margin-top: 2px; font-size: 9.5px; color: var(--gold); line-height: 1.5; }
      .feat__desc { margin-top: 4px; font-size: 10.5px; line-height: 1.5; color: var(--dim); word-break: keep-all; }
      .feat .stats { margin: 6px 0 0; gap: 6px; }
      .feat .stats li { padding: 4px 8px; text-align: left; display: flex; align-items: baseline; gap: 5px; }
      .feat .stats b { font-size: 11.5px; }
      .feat .stats span { margin-top: 0; }
      .toc__more { display: flex; align-items: baseline; padding: 8px 0 0 28px; font-size: 11px; font-weight: 600; }
      .other { padding: 7px 0; margin-bottom: 0; border-bottom: 1px dotted var(--line); }
      .other__head { display: flex; align-items: baseline; gap: 8px; }
      .other__period { margin-left: auto; font-family: var(--mono); font-size: 9.5px; color: var(--faint); white-space: nowrap; }
      .other__meta { margin-top: 1px; font-size: 9.5px; color: var(--gold); }
      .other .note__body { line-height: 1.5; }
      .other__facts { margin-top: 3px; font-size: 9.5px; line-height: 1.5; color: var(--dim); overflow-wrap: anywhere; }
      .other__facts a, .other__site { text-decoration: underline; text-underline-offset: 3px; }

      /* ---------- 프로젝트 ---------- */
      .proj { padding-top: 2mm; }
      .proj:first-of-type { break-before: auto; }
      .proj__head { display: flex; gap: 12px; padding-bottom: 12px; border-bottom: 2px solid var(--text); }
      .proj__no { font-family: var(--mono); font-size: 11px; font-weight: 700; color: var(--gold); padding-top: 5px; }
      .proj__headmain { flex: 1; }
      .proj__title { font-size: 21px; font-weight: 800; letter-spacing: -.01em; line-height: 1.2; }
      .proj__period { margin-top: 3px; font-family: var(--mono); font-size: 10px; color: var(--faint); }
      .proj__desc { margin-top: 8px; font-size: 11.5px; line-height: 1.5; color: var(--dim); word-break: keep-all; }
      .tags { margin-top: 9px; list-style: none; display: flex; flex-wrap: wrap; gap: 4px; }
      .tags li { font-family: var(--mono); font-size: 8.5px; letter-spacing: .02em; color: var(--dim); border: 1px solid var(--line); border-radius: 3px; padding: 2px 5px; }

      .block { margin-top: 11px; }
      .block__title { font-family: var(--mono); font-size: 9.5px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--gold); padding-bottom: 5px; border-bottom: 1px solid var(--line); margin-bottom: 8px; break-after: avoid; }
      .para { font-size: 11px; line-height: 1.5; color: var(--dim); word-break: keep-all; margin-bottom: 6px; }
      .bullets { list-style: none; }
      .bullets li { position: relative; padding-left: 11px; font-size: 11px; line-height: 1.5; margin-bottom: 2px; word-break: keep-all; }
      .bullets li::before { content: ''; position: absolute; left: 0; top: 7px; width: 4px; height: 4px; background: var(--gold); border-radius: 50%; }
      .note { margin-bottom: 7px; break-inside: avoid; }
      .note__title { font-size: 11px; font-weight: 700; }
      .note__body { margin-top: 3px; font-size: 11px; line-height: 1.6; color: var(--dim); word-break: keep-all; }
      .muted { margin-top: 6px; font-size: 9.5px; line-height: 1.5; color: var(--faint); word-break: keep-all; }

      .stats { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
      .stats li { border: 1px solid var(--line); border-radius: 4px; padding: 6px 10px; text-align: center; }
      .stats b { display: block; font-size: 14px; font-weight: 800; }
      .stats span { display: block; margin-top: 2px; font-size: 9px; color: var(--faint); }
      .stats-note { margin: -4px 0 8px; font-size: 9px; line-height: 1.5; color: var(--dim); }
      .metrics { margin-top: 8px; }
      .metrics .block__title { border: 0; padding-bottom: 0; margin-bottom: 4px; }
      .metrics .stats { margin-bottom: 0; }
      .metrics .stats-note { margin: 4px 0 0; }

      .shots { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
      .shot { break-inside: avoid; }
      .shot img { display: block; margin: 0 auto; width: auto; max-width: 100%; max-height: 54mm; border: 1px solid var(--line); border-radius: 4px; }
      .shots--tall { grid-template-columns: repeat(4, 1fr); }
      .shots--tall .shot img { max-height: 48mm; }
      .shot--overview img { max-height: 48mm; }
      .shot--wide { grid-column: 1 / -1; margin-bottom: 8px; }
      .shot--wide img { max-height: 76mm; }
      .shot--compact img { max-height: 60mm; }
      .arch { margin-bottom: 10px; }
      .shot figcaption { margin-top: 4px; font-size: 9px; color: var(--faint); word-break: keep-all; }

      .links { list-style: none; }
      .links li { font-size: 10px; line-height: 1.7; }
      .links b { font-family: var(--mono); font-size: 9px; letter-spacing: .06em; color: var(--gold); display: inline-block; width: 70px; }
      .links span { font-family: var(--mono); font-size: 9px; color: var(--dim); word-break: break-all; }

      a { color: inherit; text-decoration: none; }
      .proj__meta { margin-top: 6px; font-size: 10.5px; color: var(--gold); line-height: 1.5; }
      .project-links { display: flex; flex-wrap: wrap; gap: 3px 16px; list-style: none; margin-top: 8px; font-size: 10px; line-height: 1.5; }
      .project-links li { display: flex; gap: 6px; max-width: 100%; }
      .project-links li > span { flex-shrink: 0; color: var(--gold); }
      .project-links a { min-width: 0; overflow-wrap: anywhere; }
      .project-links a { text-decoration: underline; text-underline-offset: 3px; }
      .page-reference { font-size: 10px; line-height: 1.5; margin-top: 4px; }
      [data-page-target] { display: inline-block; min-width: 2ch; text-align: center; }
      .toc__page { margin-left: auto; font-family: var(--mono); color: var(--gold); white-space: nowrap; }
      .print-page { width: 184mm; height: 268mm; position: relative; break-before: page; background: white; margin: 0 auto 12mm; }
      .print-page:first-child { break-before: auto; }
      .page-content { display: flow-root; }
      .page-footer { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-between; border-top: 1px solid var(--line); padding-top: 6px; font-size: 9px; color: var(--faint); }
      .continuation { font-size: 14px; font-weight: 700; border-bottom: 2px solid var(--text); padding: 5px 0 10px; margin-bottom: 10px; }
      .continuation span { color: var(--gold); font-size: 10px; font-weight: 400; }
      .page-content > .block { display: flow-root; }
      .page-content > .block:has(> .note) { margin-top: 8px; }
      .page-content > .note { margin-top: 8px; }
      .arch { break-inside: avoid; }
      .cover { min-height: 0; }
      @media print {
        html { background: #fff; }
        .sheet { margin: 0; }
        .print-page { margin: 0; }
      }
    </style>
  </head>
  <body>
    <div class="sheet">
      <section class="cover">
        <div class="cover__kicker">${esc(t.page)}</div>
        <h1 class="cover__title">Selected<br />Work</h1>
        <div class="cover__name">${lang === 'ko' ? '임현아 · Hyonah Lim' : 'Hyonah Lim'}</div>
        <div class="cover__role">${esc(profile.role)} · ${esc(profile.location)}</div>
        <p class="cover__tagline">${lang === 'ko' ? '보안 AI 분석 서버와 웹 플랫폼을 개발하며, 결제 서비스와 공항 키오스크 운영을 경험했습니다.' : esc(profile.tagline)}</p>
        <div class="cover__contact">${contacts
          .map((c) => `<a href="${esc(c.href)}">${esc(c.label)} · ${esc(c.href.replace(/^https?:\/\//, '').replace(/^mailto:/, ''))}</a>`)
          .join('')}</div>

        ${
          full
            ? `${skillsBlock}
        <nav class="toc">
          <h2 class="toc__title">${esc(t.contents)}</h2>
          <ul class="toc__list">${detailed
            .map(
              ({ p, no }) =>
                `<li><span class="toc__no">${no}</span><a class="toc__name" href="#project-${esc(p.slug)}">${esc(p.title)}</a><span class="toc__page" data-project="project-${esc(p.slug)}"></span></li>`,
            )
            .join('')}</ul>
        </nav>`
            : `<nav class="toc">
          <h2 class="toc__title">${esc(t.featured)}</h2>
          <ul class="feats">${groups.map((g) => featuredCard(g, bySlug)).join('')}</ul>
          <div class="toc__more"><a href="#project-others">${pad(groups.length + 1)} · ${esc(t.others)} (${others.length})</a><span class="toc__page" data-project="project-others"></span></div>
        </nav>
        ${skillsBlock}`
        }
      </section>

      ${detailed.map(({ p, no }) => projectSection(p, no)).join('\n')}
      ${others.length ? othersSection(others, pad(groups.length + 1)) : ''}
    </div>
    <script>${readFileSync(resolve(root, 'scripts/lib/paginate-portfolio.js'), 'utf8')}</script>
  </body>
</html>
`
}

// --- run ---
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' })
const mod = await server.ssrLoadModule(`/src/content/${lang}.ts`)
await server.close()

const htmlPath = resolve(root, `docs/portfolio${lang === 'en' ? '-en' : ''}${full ? '-full' : ''}.html`)
const pdfPath = resolve(root, `public/portfolio-${lang}${full ? '-full' : ''}.pdf`)
writeFileSync(htmlPath, html(mod[lang]))
console.log(`html  → ${htmlPath}`)

if (!existsSync(CHROME)) {
  console.log(`chrome 없음(${CHROME}) — HTML 만 생성했습니다.`)
  process.exit(0)
}
await renderPdfs([{ label: `portfolio-${lang}`, html: htmlPath, pdf: pdfPath }], {
  onDone: ({ pdf, printAudit }) => {
    console.log(`pdf   → ${pdf}`)
    if (printAudit) console.log(`pages → ${printAudit.length} (overflow checked)`)
  },
})
