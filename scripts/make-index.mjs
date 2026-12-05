#!/usr/bin/env node
/**
 * Build a DSH plugin index for this bundle.
 *
 *   node scripts/make-index.mjs --repo https://github.com/<you>/dsh-software-copyright
 *
 * The index and its icon are written to site/. Publish that directory on any
 * https static host, then add the index URL under 插件 → 发现 → 添加索引源.
 */

import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function arg(name) {
  const i = process.argv.indexOf(`--${name}`)
  return i === -1 ? undefined : process.argv[i + 1]
}

const repo = arg('repo')
if (!repo || !/^https:\/\//.test(repo)) {
  console.error('用法: node scripts/make-index.mjs --repo https://github.com/<you>/dsh-software-copyright [--commit <sha>]')
  process.exit(1)
}

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const en = JSON.parse(readFileSync(join(root, 'locale/en.json'), 'utf8')).meta
const zh = JSON.parse(readFileSync(join(root, 'locale/zh.json'), 'utf8')).meta

let commit = arg('commit')
if (!commit) {
  try {
    commit = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
  } catch {
    console.error('拿不到 git commit：先提交并推送仓库，或显式传 --commit <40 位 SHA>')
    process.exit(1)
  }
}
if (!/^[0-9a-f]{40}$/.test(commit)) {
  console.error(`commit 必须是 40 位十六进制 SHA，收到: ${commit}`)
  process.exit(1)
}

const iconName = `${pkg.name}.svg`
mkdirSync(join(root, 'site/icons'), { recursive: true })
copyFileSync(join(root, 'icon.svg'), join(root, 'site/icons', iconName))

const index = {
  format: 1,
  title: { en: 'Software copyright tools', zh: '软著登记工具' },
  description: {
    en: 'Plugins for preparing a China software copyright (R11) registration package.',
    zh: '准备中国计算机软件著作权（R11）登记材料的插件。',
  },
  plugins: [
    {
      name: pkg.name,
      title: { en: en.title, zh: zh.title },
      description: { en: en.description, zh: zh.description },
      icon: `icons/${iconName}`,
      ...(arg('author') ? { author: arg('author') } : {}),
      homepage: repo,
      repository: { url: repo },
      versions: [
        {
          version: pkg.version,
          publishTimestamp: Math.floor(Date.now() / 1000),
          source: { type: 'git', url: repo, commit },
          ...(pkg.engines?.dsh ? { engines: { dsh: pkg.engines.dsh } } : {}),
        },
      ],
    },
  ],
}

writeFileSync(join(root, 'site/index.json'), `${JSON.stringify(index, null, 2)}\n`)
console.log('wrote site/index.json')
console.log(`  plugin: ${pkg.name}@${pkg.version}`)
console.log(`  commit: ${commit}`)
