/**
 * Registers the software-copyright registration guide as a runtime skill so any
 * agent can load it when the user asks about 软著 / R11 / 鉴别材料.
 */

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export const name = 'software-copyright-guide'
export const inject = ['skills']

const SKILL_NAME = 'software-copyright-registration'

const DESCRIPTION = '中国计算机软件著作权（R11）登记流程指南：权属判断、申请表逐项、源程序与文档鉴别材料规格、签章承诺、退回原因与提交前核对。'

const WHEN_TO_USE = '当用户要申请/查询软著、填写 R11、准备源程序或文档鉴别材料、核对申请包，或询问登记流程与退回原因时使用。'

const CONTENT = readFileSync(new URL('./skills/guide.md', import.meta.url), 'utf8')

export function apply(ctx) {
  ctx.skills.register({
    name: SKILL_NAME,
    description: DESCRIPTION,
    whenToUse: WHEN_TO_USE,
    source: 'custom',
    content: CONTENT,
    resourceBase: {
      kind: 'directory',
      path: fileURLToPath(new URL('./skills/', import.meta.url)),
    },
  })
}
