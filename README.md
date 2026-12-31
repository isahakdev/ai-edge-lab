# AI Edge Lab — Pocket Intelligence Workshop | এআই এজ ল্যাব

A hands-on, interactive workshop website about AI moving onto the phone/device itself
(edge AI), plus security and robotics — built from the AI updates of **30 December 2026**.

**Status: PENDING APPROVAL — built locally only, not live yet.**
Proposed repository: `ai-edge-lab`. Predicted live URL after approval and deployment:
https://isahakdev.github.io/ai-edge-lab/ (not live at the time of writing).

## What is inside

- **Lab Stations** — twelve benches, one per story, with category filters, search and a
  detail modal (facts, status label and source for each).
- **Pocket Fit calculator** — model size / free phone storage / connection speed sliders
  giving download time, storage share, remaining storage and a plain-language verdict.
- **Size comparison bars** and a token-speed visualizer at Marlin-4B's claimed rate.
- **Readiness checklist** with a score, saved in `localStorage` on the visitor's device.
- **Timeline** (24–30 Dec 2026), a **Reality Check** table (confirmed / claimed /
  unreleased / reported), an **FAQ** accordion and a **Sources** section.
- English first with a full Bengali translation toggle, light/dark theme toggle,
  phone-first responsive layout, sticky navbar with phone hamburger menu, and a fast
  GDFA-style hover halo in the site's amber/orange theme colour (desktop pointer only).

## AI updates reviewed (30 December 2026)

Sources:

- AI.info Daily, 30 Dec 2026 — https://ai.info/daily/2026-12-30
- All Advanced AI, 30 Dec 2026 — https://alladvancedai.com/blog/ai-news-december-30-2026
- Kim Kyung-jin AI Daily Briefing, 30 Dec 2026 — https://kimkj.com/en/ai-board-en/?mod=document&uid=26535

Stories covered:

1. **Telegram TinyASR open-sourced** — 30–38 MiB INT4 Zipformer per language, 75 languages,
   on-device phone/desktop/browser (WebAssembly), offline transcription, no cloud API cost.
   (All Advanced AI, 30 Dec)
2. **Google testing offline Gemini chat** — downloadable ~2.6 GB Gemma 4 found in an
   Android Authority APK teardown; not announced, cannot trigger yet; local/cloud switching
   in one thread. Labelled unreleased/teardown. (All Advanced AI, 30 Dec)
3. **Marlin-4B** — 2.6 GB (2.0 GB mobile), claimed ~114.9 tok/s on Apple M4 Max, reported
   66.0% average across six benchmarks, recurrent KV memory + 4-bit quantization, based on
   Qwen3.5-4B. Labelled claimed/reported. (Kim briefing, 30 Dec)
4. **Sand AI MAGI-2** — weights + inference code released, generates video and sound
   together, free for specified non-commercial use, commercial use needs a written license,
   reference setup 8 GPUs at ~240 GB each. (AI.info, 30 Dec)
5. **Robbyant (RobbyAnt)** — RMB 6B (~$840M) Series A from 20+ investors, announced 29 Dec,
   embodied/robot foundation models and commercial deployment. (AI.info / All Advanced AI)
6. **Gemini 4 Hydrogen & Carbon code copied** in an isolated cloud testing environment
   intrusion on 24–25 Dec via an employee-credential vulnerability; Google says no
   customer/user/training data or unreleased models were accessed, no tampering evidence,
   assisting law enforcement. (All Advanced AI / AI.info)
7. **OpenAI Codex Cloud iPhone/iPad app previews** in the browser for eligible ChatGPT
   users; no Mac needed per the Kim briefing. (AI.info, 30 Dec)
8. **SMAT self-organizing coding agent teams** — no central supervisor, reported 73% test
   pass vs 64% fixed hierarchy, >40% cost cut; paper submitted 21 Dec, publicized 29 Dec
   (Microsoft Research Asia + Huazhong + Fudan). (Kim briefing, 30 Dec)
9. **Anthropic Claude Desktop update** removing anti-fraud test code; test ran 15–27 Dec on
   <10% of Free/Pro/Max/Ultra users, chats not read, collected data being deleted, users
   should update. (All Advanced AI, 29 Dec update)
10. **OpenAI reportedly (FT)** eyeing 2027 custom chip sales with Broadcom and an ad-funded
    free tier — labelled reported, not confirmed. (All Advanced AI, 30 Dec)
11. **Meta Stem Fission** models to separate songs into tracks. (AI.info, brief)
12. **TUM + SimForge** plan a Munich digital twin plus 10,000 autonomous-driving scenarios.
    (AI.info, 30 Dec)

Company-reported and claimed figures are labelled as reported/claimed on the site; no
invented statistics or testimonials are used.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Next.js. For a production static export:

```bash
npm run build
```

The build uses `output: 'export'`, `basePath: '/ai-edge-lab'`, `trailingSlash: true` and
unoptimized images, ready for GitHub Pages once approved.

## Tech

React 19, Next.js 15 (App Router), TypeScript. Photos are real Unsplash images loaded from
`images.unsplash.com`.
