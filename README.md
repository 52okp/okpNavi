# okpNavi

[![Version](https://img.shields.io/badge/version-v1.0.3-0868f7)](https://github.com/52okp/okpNavi/releases/tag/v1.0.3)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

okpNavi 是一款独立开发、基于 EdgeOne KV 的轻量级网址导航站。

项目仓库：https://github.com/52okp/okpNavi

## 已实现

- 响应式公开导航、即时搜索、分类定位、深浅主题
- 公开数据 API 与本地种子数据回退
- 管理员登录、分类和链接的新增/编辑/删除
- 版本化 KV 写入，避免直接覆盖过程中产生半成品数据
- 从旧 SQLite 精简迁移的公开链接；私有链接未写入公开种子文件

## 本地预览

```bash
npm install
npm run dev
```

普通 Vite 本地预览会读取 `public/data/seed.json`。Edge Functions 和登录管理需要 EdgeOne 环境。

## 部署到 EdgeOne Makers

1. 将项目推送到私有 Git 仓库，并在 EdgeOne Makers 创建项目。
2. 构建命令使用 `npm run build`，输出目录使用 `dist`。
3. 新建 KV 命名空间并绑定到项目，变量名必须填写 `OKP_NAVI_KV`。
4. 添加加密环境变量：
   - `ADMIN_PASSWORD`：请设置全新的强密码，不要沿用其他系统的密码。
   - `SESSION_SECRET`：至少 32 位随机字符串。
5. 首次部署后访问 `/admin.html` 登录。KV 为空时管理页会自动载入旧站的公开种子数据，检查后点击“保存到 KV”即可完成初始化。

> 第一版故意移除了 PHP 在线升级、SQLite 文件备份、文件上传和订阅功能。KV 遵循最终一致性，后台保存后的全球节点同步可能有延迟。
