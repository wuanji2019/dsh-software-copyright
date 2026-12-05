# 发布到 DSH 插件市场

DSH 的“插件市场”不是中心化商店，而是**插件索引**：一个 JSON 文件，列出可安装的组合包及其版本、来源、图标。用户打开实验性的「自定义插件索引」后，在 **插件 → 发现** 里添加索引 URL，就能浏览和安装。

所以上架 = 把组合包推到一个公开 Git 仓库 + 生成索引 + 把索引放到 https 静态主机。

## 0. 已就绪

- 组合包：本目录，已 `git commit`。
- 索引生成器：`scripts/make-index.mjs`。
- 图标与详情页已按规范准备（`icon.svg`、`docs/DETAIL*.md` + `docs/preview.svg`）。

## 1. 推到公开仓库

```sh
cd dsh-software-copyright
git remote add origin https://github.com/<you>/dsh-software-copyright.git
git branch -M main
git push -u origin main
```

仓库必须是公开的，索引里的 `source.url` 才能被其他用户安装。

## 2. 生成索引

```sh
node scripts/make-index.mjs \
  --repo https://github.com/<you>/dsh-software-copyright \
  --author "<你的名字>"
```

脚本会读取 `package.json` 的版本与 `engines.dsh`、当前 git commit，写出：

```
site/index.json
site/icons/dsh-software-copyright.svg
```

## 3. 托管 site/

任选一种：

- **GitHub Pages**：把 `site/` 内容放到 `gh-pages` 分支（或 `main` 的 `/docs`），在仓库 Settings → Pages 里启用。
- **对象存储 / 任意静态主机**：上传 `site/`，保证 `index.json` 以 2xx 返回、不重定向、UTF-8。

索引 URL 形如：

```
https://<you>.github.io/dsh-software-copyright/index.json
```

## 4. 在 DSH 里添加索引源

1. **插件 → 实验性插件 → 自定义插件索引**，打开开关。
2. **插件 → 发现 → 添加索引源**，填入上面的 `index.json` URL。
3. 在「软著登记工具」下找到「软件著作权登记指南」，确认来源是 `git+https://github.com/<you>/...` 和对应 commit，再安装。

DSH 只校验索引格式，不验证标题、作者、图标等声明；安装前核对确认框里的来源即可。

## 5. 更新版本

改完内容后：

```sh
# 改 package.json 的 version
git add -A && git commit -m "release: 1.0.1" && git push
node scripts/make-index.mjs --repo https://github.com/<you>/dsh-software-copyright
# 重新部署 site/
```

同一个包的新版本会出现在插件页的版本列表里。

## 备选：发 npm

如果能发布 npm 包，把索引里的 `source` 改成 `{ "type": "npm" }`，DSH 会安装 `dsh-software-copyright@1.0.0`。`engines.dsh` 仍然是 `>=0.2.0-rc.2`。

## 校验

提交前用官方索引校验器检查 `index.json`；本地也可以直接把索引 URL 加进 DSH，看「管理索引源」里是否报错。常见错误：`format` 不是 1、`commit` 不是 40 位十六进制、本地化文本缺少 `en`、图标超过 32 KiB 或不是 SVG/PNG/JPEG/WebP。
