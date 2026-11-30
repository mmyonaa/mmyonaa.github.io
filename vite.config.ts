import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { en } from './src/content/en'
import { buildLlmsTxt } from './src/llms'

// 푸터 콜로폰에 찍는 버전·커밋. 버전 정본은 package.json, 커밋은 빌드 시점의 HEAD.
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string }
let commit = ''
try {
  commit = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
} catch {
  /* git 이 없는 환경 — 커밋 표기 생략 */
}

// /llms.txt 를 영문 콘텐츠에서 만든다 — 빌드 산출물로 내고, 개발 서버에서도 같은 내용을 응답한다
function llmsTxt(): Plugin {
  return {
    name: 'llms-txt',
    configureServer(server) {
      server.middlewares.use('/llms.txt', (_req, res) => {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.end(buildLlmsTxt(en))
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: buildLlmsTxt(en) })
    },
  }
}

// https://vite.dev/config/
// 루트 사용자 페이지(mmyonaa.github.io)로 배포하므로 base 는 '/'.
// 하위 경로(<user>.github.io/<repo>/)로 배포한다면 '/<repo>/' 로 변경하세요.
export default defineConfig({
  plugins: [vue(), llmsTxt()],
  base: '/',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __COMMIT_HASH__: JSON.stringify(commit),
  },
})
