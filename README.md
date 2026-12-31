# Davflare Website

[Website](https://davflare.com/) · [中文教程](https://davflare.com/zh/guides/) · [Interactive demo](https://davflare.com/demo/) · [Davflare source](https://github.com/fanchenggang/Davflare)

This repository builds the official Davflare website, guides, demo and R2 cost calculator. The drive and browser extension live in [Davflare](https://github.com/fanchenggang/Davflare). Sponsor registration and the dashboard run separately. This repository includes only the public badge client.

官网、七语教程、演示和 R2 计算器在此维护。网盘和浏览器扩展在主仓库维护。赞助登记与管理后台独立部署，这里仅包含公开的徽章客户端。

## Local preview · 本地预览

Use Node.js 24 at the repository root. The checks run offline after installation. Serve only the generated directory.

```sh
npm ci
npm run check
python3 -m http.server 8711 --bind 127.0.0.1 -d dist-site
```

Open [English](http://127.0.0.1:8711/) or [简体中文](http://127.0.0.1:8711/zh/). To rebuild only the release files, run `npm run build`.

## Contributing · 参与维护

- Edit [guides](website/guides/) and [dictionaries](website/locales/) for en, zh, zh-TW, ja, ko, de and ru. Keep filenames and command blocks aligned. Review each translation against its English source before running e.g. `node website/validate.mjs --review de docker-s3.md`.
- 修改正文后，用实际发布日期运行 `node website/build.mjs --record-date=YYYY-MM-DD`，检查并提交 `website/lastmod.json`。提交前用 `npm run check` 验证七语页面、站点地图、链接和 Worker。
- See the [publishing guide](website/README.md) for release settings, analytics and IndexNow. Do not include credentials, application data or signing keys in contributions.

## Shared source · 共享代码

The site builds from this checkout alone. [client-revision.txt](client-revision.txt) pins the public Davflare revision used for screenshots, language helpers, the publishing renderer and the offline badge verifier. CI compares these files with that revision. To update, review a committed Davflare tree, then run the following with its checkout path and full commit SHA.

```sh
npm run sync:client -- ../Davflare <commit>
git diff
npm run check
```

Review shared language changes before updating the [locale snapshot](website/locale-revisions.json) with `node website/validate.mjs --snapshot`. The [original website history](https://github.com/fanchenggang/Davflare/commits/7287bec8b8b0dd8d41342818973e18e477e167f3/website) remains available in Davflare. [MIT](LICENSE).
