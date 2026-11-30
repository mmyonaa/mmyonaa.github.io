// /llms.txt — 사람·프로젝트 목록을 기계가 읽을 형태로 제공한다.
// 손으로 쓴 사본은 콘텐츠와 따로 놀아 어긋나므로, 빌드 때 영문 콘텐츠에서 생성한다(vite.config.ts).

import type { SiteContent } from './content/types'

const SITE = 'https://mmyonaa.github.io/'

const sentence = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`)

export function buildLlmsTxt(c: SiteContent): string {
  const contact = (label: string) => c.contacts.find((x) => x.label === label)?.href ?? ''
  const now = c.aboutDetail.timeline[0]

  const projects = c.projects.map((p) => {
    const extra = [
      p.status && `Status: ${sentence(p.status)}`,
      p.link && `Live: ${p.link}`,
      p.repo && `Repo: ${p.repo}`,
    ].filter(Boolean)
    return `- [${p.title}](${SITE}#/project/${p.slug}) — ${p.period}. ${[sentence(p.description), ...extra].join(' ')}`
  })

  return `# ${c.profile.fullName}

> Full-stack developer in Seoul, Korea. Builds web services end to end — from requirements to deployment and operations — across security/AI platforms, global commerce, kiosks, and admin tools. Stack: Vue, React/Next.js, TypeScript, Node (Fastify, Koa), PostgreSQL, Redis/BullMQ, LiteLLM.

- Site: ${SITE}
- GitHub: ${contact('GitHub')}
- LinkedIn: ${contact('LinkedIn')}
- Blog: ${contact('Blog')}
- Résumé (ko): ${SITE}resume-ko.pdf · (en): ${SITE}resume-en.pdf
- Now: ${now.title} (${now.period})

## Projects

${projects.join('\n')}

## Notes

- Project pages are hash-routed (\`#/project/<slug>\`); all pages share one HTML document.
- Content source: https://github.com/mmyonaa/mmyonaa.github.io/tree/main/src/content
`
}
