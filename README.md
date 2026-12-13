# Lumo

Personal learning PWA using Laravel Go v0.3.0, Vue 3 and Vite. Use Go 1.27.5 and Node 24. From the repository directory on Linux or macOS, run once

```sh
npm ci
npm run build
printf 'APP_NAME=Lumo\nAPP_URL=http://localhost:3000\nSESSION_DRIVER=cookie\nCACHE_STORE=memory\nAPP_KEY=base64:%s\n' "$(openssl rand -base64 32)" > .env
```

Start with `go run . serve --host 127.0.0.1 --port 3000` and open http://localhost:3000. Rebuild after UI edits. Restart after changing courses.json. Each item pairs a prompt and its answer. Other answers in the lesson become distractors.

Use HTTPS on a phone for installation and microphone access. Open online before going offline. Speech synthesis depends on installed voices and may require connectivity. Recordings stay in memory until leaving a prompt. Progress lives in localStorage per browser and origin. Clearing site data clears progress.

Smoke check: complete Greetings with 3 of 4 correct, reload, verify 10 XP and Introducing yourself unlocked. Correct the missed question in Practice. Switch to English and check playback. Reload offline after service worker activation.
