import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import type { SiteConfig } from 'vitepress'

const movedPrograms = [
  { current: 'tedu-cmpe-ug', former: 'lisans', department: 'tedu' },
  { current: 'hu-ceng-grad', former: 'lisansustu', department: 'hacettepe' },
]

export async function writeLegacyRedirects({ pages, outDir, site }: SiteConfig) {
  for (const { current, former, department } of movedPrograms) {
    const programRoot = 'programlar/' + current + '/'
    const programPages = pages.filter((page) => page.startsWith(programRoot))

    await Promise.all(programPages.map(async (page) => {
      const pageFile = page.slice(programRoot.length).replace(/\.md$/, '.html')
      const legacyPath = pageFile === 'index.html'
        ? former + '/index.html'
        : former + '/' + department + '/' + pageFile
      await writeRedirect(outDir, legacyPath, site.base + programRoot + pageFile)
    }))
  }

  await writeRedirect(outDir, 'cip-tasarimi/index.html', site.base + 'egitimler/cip-tasarimi/')
}

async function writeRedirect(outDir: string, legacyPath: string, destination: string) {
  const target = encodeURI(destination.replace(/\/index\.html$/, '/'))
  const output = join(outDir, legacyPath)

  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, redirectHtml(target), { flag: 'wx' })
}

function redirectHtml(target: string) {
  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex">
  <title>Sayfa taşındı | Defter</title>
  <script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
  <noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
</head>
<body>
  <p>Defter’deki sayfa taşındı. <a href="${target}">Yeni adrese git</a>.</p>
</body>
</html>
`
}
