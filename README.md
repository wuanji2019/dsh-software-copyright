# dsh-software-copyright

软件著作权（R11）登记流程指南，作为 DSH 组合包提供给 agent。安装后注册一个运行时技能 `software-copyright-registration`，用户说「帮我申请软著」「检查我的软著材料」或直接点名技能时按需加载。

## 它做什么

- 权属判断：个人 / 公司 / 合作 / 委托 / 下达任务，以及职务作品风险。
- 申请表逐项：名称、简称、版本、开发完成日期、发表状态、权利取得、功能与技术特点。
- 源程序鉴别材料：前 30 页 + 后 30 页、每页 ≥50 行、页眉与版本一致、折行与分页。
- 文档鉴别材料：不足 60 页全部提交、每页 ≥30 行、文档类型选择。
- 签章与真实性承诺：诚信声明、不得代签、AI 生成材料的声明边界。
- 退回高发原因与提交前核对清单。

## 安装

在 DSH 中通过插件市场索引安装，或在本地开发时：

```sh
dsh plugin --profile <name> add ./dsh-software-copyright
```

也可以把目录交给 **插件 → 添加插件**。安装后新开一个会话，问「帮我申请软著」即可。

## 结构

```
package.json          dsh.bundle 声明
cordis.patch.yml      插入 software-copyright-guide 插件行
index.js              ctx.skills.register 注册指南技能
skills/guide.md       指南正文（技能加载的内容）
locale/{en,zh}.json   插件标题、描述、详情文档
docs/DETAIL*.md       插件详情页（单图）
docs/preview.svg      详情页配图（无文字）
icon.svg              插件图标
site/                 可直接托管的插件索引
scripts/make-index.mjs 生成索引
```

## 发布到插件市场

DSH 没有中心化市场：市场是「插件索引」——一个 JSON 文件，放在任意静态主机上，用户在 **插件 → 发现 → 添加索引源** 里填它的 URL。步骤如下：

1. 把本目录推到一个公开 Git 仓库（GitHub / GitLab）。
2. 生成索引（读取当前 commit 与仓库地址）：

   ```sh
   node scripts/make-index.mjs --repo https://github.com/<you>/dsh-software-copyright
   ```

   产物在 `site/index.json` 与 `site/icons/`。
3. 把 `site/` 发布到 GitHub Pages、对象存储或任意 https 静态主机。
4. 在 DSH：**插件 → 实验性插件 → 自定义插件索引** 打开，**发现 → 添加索引源**，填入 `index.json` 的 URL。

索引字段与校验规则见 DSH 文档 `docs/user/guide/plugin-market.zh.md`。提交前建议用官方索引校验器检查一遍。

## 注意

- 指南是流程参考，不构成法律意见；具体规则、费用、时限以中国版权保护中心当期要求为准。
- 技能只读取包内 `skills/guide.md`，不联网、不上传内容。
- 插件关闭后技能不再注册，不残留状态。
