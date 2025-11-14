## Dependencies and versions

- Node.js: 22.x
- pnpm: 10.11.1
- Rust: stable (latest) with cargo
- Tauri CLI: 2.8.4
- Vite: 5.4.19
- TypeScript: 5.9.2
- @vitejs/plugin-react: 4.7.0
- @tanstack/react-router: 1.131.35
- @tanstack/react-query: 5.87.1
- @tauri-apps/api: 2.8.0
- @tauri-apps/plugin-* family: as in apps/desktop/package.json
- @lingui/*: 5.4.1
- React / React DOM: 18.3.1

## Build (staging, macOS/Windows)

macOS:

```bash
export VITE_BYOM_BASE_URL="https://staging.litellm.us-west-2.cicerotech.link/"
export VITE_BYOM_MODEL="azure-gpt-4.1-2025-04-14"
export VITE_BYOM_API_KEY="<YOUR_KEY>"
export VITE_DEEPGRAM_API_KEY="<YOUR_DEEPGRAM_KEY>"
pnpm -C apps/desktop tauri build --config ./src-tauri/tauri.conf.staging.json
```

Windows (PowerShell):

```powershell
$env:VITE_BYOM_BASE_URL="https://staging.litellm.us-west-2.cicerotech.link/"
$env:VITE_BYOM_MODEL="azure-gpt-4.1-2025-04-14"
$env:VITE_BYOM_API_KEY="<YOUR_KEY>"
$env:VITE_DEEPGRAM_API_KEY="<YOUR_DEEPGRAM_KEY>"
pnpm -C apps/desktop tauri build --config ./src-tauri/tauri.conf.staging.json
```

## What the build embeds

- LLM (BYOM): base URL, API key, model
- STT (Deepgram): base URL (defaults to https://api.deepgram.com), API key, model nova-3

## First run behavior

- Onboarding is disabled; users start in guest mode
- STT provider set to Custom (Deepgram) with model nova-3
- LLM set to Custom using BYOM base URL/model


