# Renovate Demo

這是「賴瑞諾德拆解所」的教學示範 repo，故意使用較舊的 npm 套件版本，示範 Renovate 如何掃描 dependency、建立 Dependency Dashboard，並自動開出更新 PR。

**教學用途，請勿部署。** 本專案不含真實金鑰或私人資料。

## Demo 設定重點

- `renovate.json`：repo 層級設定，非 major 更新分組、major 更新分開人工審核。
- `.github/workflows/renovate.yml`：在 GitHub Actions 自架執行 Renovate。
- `.github/renovate-global.json`：self-hosted 全域設定，使用獨立 branch prefix。
- CI：`npm ci` + `npm test`。
