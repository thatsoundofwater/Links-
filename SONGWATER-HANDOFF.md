# songw@ter: handoff

Gift-song website by @water (producer name **Rainy Keys**). Live at **https://songwater.studio**. Tagline "songs that flow". Sells a custom beat ($49), a full song ($149, AI vocals via Suno; he writes and produces everything else), and a beat lease ($29).

## How to work with @water (read first)
- Keep replies short and plain. Don't guess or overbuild. When unsure what he means visually, **show options or ask for a screenshot first**. Trial and error burns his usage and he hates it.
- Change only what he asked for. Back up every file before editing (`/home/claude/backups/...` or alongside).
- Look: his own calm off-white "linen" look, Apple-clean, water theme, subtle elegant motion, no clutter, nothing "Android". All UI copy is lowercase.
- Never show his legal name publicly. Use songw@ter / Rainy Keys / @water.
- He doesn't handle secret keys through chat. He pastes them into Supabase himself.

## Stack and deploy
- Repo: `thatsoundofwater/Links-`. The site is in `songwater/`.
- Hosting: **Cloudflare Pages**, project `songwater`. Root = repo root, output dir = `songwater`, production branch `main`. It auto-deploys on push and takes about 1 minute.
- Cache-bust: bump `?v=MMDDHHMM` on the css/js links in `index.html`, `for.html` and `make.html` on every push:
  `sed -i -E "s/\?v=[0-9]+/?v=$(date +%m%d%H%M)/g" index.html for.html make.html`
- `functions/for/[[slug]].js`: Cloudflare Pages Function. It serves `/for/<slug>` from `for.html` and writes "a song for <name>" into the title and og tags.
- DNS is on Cloudflare (nameservers grant/sunny). Resend's email DNS records were added via Domain Connect.

## Files (`songwater/`)
- `index.html`, `styles.css`, `app.js`, `config.js`: the homepage.
- `for.html`: the **gift page** (see below).
- `make.html`: private uploader at `/make` (noindex). It publishes gift pages and needs the admin key.
- `terms.html`: policies. Covers 2 free revisions, a refund only before work starts, a commercial license or a cut for big brands, rush pricing, and a lease section (`#lease`): Rainy Keys keeps all rights.
- `404.html`, `_headers` (css/js must-revalidate), `demo/demo.mp3` (placeholder tone for the demo gift).
- `styles.css` has many appended blocks, and later rules override earlier ones.

## config.js
- `beats`: 6 **placeholders** with water names and tints (pacific, drift, blue river, flow, low tide, still water). Replace them with his real beats and names when he sends them.
- `checkout`: Stripe Payment Links (live). All redirect to `https://songwater.studio/?thanks=1`.
  - beat $49 `.../6oU5kwbokfqpbfsdO9dfG02`
  - song $149 `.../bJe8wI0JGfqpgzM25rdfG01`
  - beat_48 $79 `aFafZa3VS6TTcjwbG1dfG03`
  - beat_24 $99 `6oUcMY4ZWcedcjwaBXdfG04`
  - song_48 $179 `dRm7sE784dih2IWdO9dfG05`
  - song_24 $199 `fZudR2bok2DDaboaBXdfG06`
  - lease $29 `eVq9AM8c8eml4R4dO9dfG07`
- `lyric: { file:'', words:[] }`: the homepage lyric-phone demo. It plays real audio once this is filled in.

## Homepage behavior (app.js)
- Hero line + mist react to the beat player. There's a beat list, and each row has "use this beat ›", which opens **put a song on it ($149)** or **just the beat ($29 lease)**. The lease requires a "no rights" checkbox and opens an inline checkout.
- "or describe the beat ›" opens the **custom beat** form.
- Order form (`#orderForm`): song vs beat fields (beat-only rows have no voice, lyrics, mood or occasion). The music card has "you pick" (all options) and "i'll pick" (optional note). Rush chips. Hum/attach upload. A review sheet "the stack", then "send it", saves the order, then redirects to Stripe with `prefilled_email` and `client_reference_id`.
- The order form has a "close" pill and Escape closes it. Sheets: questions, contact, review.
- Footer: "more from @water" app-icon swipe row, plus an enki atlas friend card.

## Backend: Supabase project "manifest" (`dhwhclnebodoespzzwok`, free plan)
- Tables: `songwater_orders` (includes `details` jsonb, `paid`, `status`, `attachments`) and `songwater_gifts` (slug pk, for_name, from_name, message, media_url, media_type, **lyrics**, **word_times** jsonb, order_id, published; anon can select published rows).
- Buckets: `songwater-uploads` (private, for hums) and `songwater-gifts` (public, for finished songs).
- Edge functions (all verify_jwt false). Local sources: `/home/claude/fn/index.ts`, `/home/claude/fn-gift/index.ts` and `/home/claude/fn-stripe/index.ts`, with backups next to them.
  - `songwater-order`: saves orders and contact messages and emails @water. Labels: custom beat / full song / beat lease (as-is).
  - `songwater-stripe`: Stripe webhook. Marks the order paid and emails @water "paid ✓". Emails the buyer "got it…": a lease buyer gets the rights note, a beat buyer gets "your beat".
  - `songwater-gift`: admin-key protected. GET lists gifts. POST uploads a file plus lyrics/word_times, or toggles publish.
- Email: Resend. songwater.studio is **verified**. Sender is hardcoded as `"songw@ter" <hello@songwater.studio>` (overridable with `SONGWATER_FROM`). Owner emails go to thatsoundofwater@gmail.com.
- Stripe webhook destination: created, Snapshot payload, `checkout.session.completed`, pointing at songwater-stripe. He saved `STRIPE_WEBHOOK_SECRET` himself. This is unverified until the first real paid order ("paid ✓" email should arrive).
- A Stripe connector exists on his claude.ai account (account `acct_1UnfkH5yvRPsrzJd`, live). Stripe's dashboard does not load in the cloud browser.

## Gift page (`for.html`): CURRENT STATE, HE IS NOT HAPPY WITH IT
Flow: he finishes a song and goes to `/make`. There he enters the name, from, note, audio file and lyrics, then uses a **tap-along timer** (tap once per word while the song plays; taps are shifted 0.15 s earlier). That publishes `songwater.studio/for/<slug>`. The buyer texts the link to the recipient.

What the page does now:
- Full screen, linen background.
- Intro: "a song for **name**", "from X", "tap to play".
- Lyrics in the **@rea 3 layout**: big bold left-aligned lines that scroll up, with the word being sung darkest (the name in blue), sung words mid-grey, unsung light. No tilt.
- At the bottom: the **homepage hero line** (vibrates while playing, fills blue as progress) with the **homepage mist sitting on the line** (drifts, changes color, pulses with bass when the audio allows CORS).
- Tapping anywhere pauses or resumes, and everything stops on pause.
- After the end: an outro "songw@ter · songs that flow", then the note (big ink, signed "— from-name"), **play again** and **save video** side by side, then a small grey "make a song for someone ›".
- The line eases flat when the music stops. The stage fills the screen, with the line near the bottom. The mist starts on the homepage blue (74,128,196) and cycles.
- **He approved this version (Dec 18, "looks good now"). Don't redesign it without asking.**
- Save as video: renders the same look on a 1080×1920 canvas, records it in real time with MediaRecorder (mp4 on iPhone/Chrome), then opens the share sheet or downloads.
- If no lyrics or timing exist: an audio file shows only the intro and the line. A video upload plays the video.
- Demo: `songwater.studio/for/demo` (row in songwater_gifts, audio `/demo/demo.mp3`).

Known issues and complaints:
- He calls it buggy and a usage hog. He's complained about sync, pausing, scrolling, the line not stopping (fixed), and the line and mist sitting too high (just changed: stage = full screen, line near the bottom). **Verify on a real iPhone.**
- He went back and forth on the design: a phone frame (rejected), a centered stack (option C, replaced), and now the @rea 3-style layout. **Ask before changing the look again**, and get a screenshot of exactly what he means.
- I offered a simpler alternative he hasn't chosen yet: he makes the lyric video himself (CapCut) and the gift page just plays it with the line and mist.
- `make.html` can't publish until `SONGWATER_ADMIN_KEY` is set in Supabase secrets. The MCP secret form was paused by Supabase, so he must add it at supabase.com/dashboard/project/dhwhclnebodoespzzwok/functions/secrets.

## Still to do (his side unless noted)
1. Set `SONGWATER_ADMIN_KEY` in Supabase.
2. Send the real beats (mp3 plus water names) so the agent can swap out the placeholders in `config.js`.
3. Make example songs (an "ava" song). Optionally fill `config.lyric` for the homepage phone.
4. Do a real test purchase, then refund it in Stripe (Payments → payment → Refund) to confirm the "paid ✓" email.
5. Delete the old Vercel project.

## Testing tips
- Local: `/tmp/pol/srv.sh <script.py>` serves `songwater/` on :8765 and runs Playwright. The sandbox blocks mzstatic, enkiatlas and supabase.co.
- Headless Chromium can't decode mp3, so use wav to test save-as-video.
- The cloud browser (`mcp__remote-browser__*`) works for checking the live site.
