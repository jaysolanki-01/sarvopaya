# Sarvopaya — Brand Film (`Beyond Marketing. Towards Business Growth.`)

Isolated Remotion + GSAP 4K brand film project keeping the production Next.js website untouched.

## Specifications
- **Master Resolution**: `3840 × 2160` (16:9 4K)
- **Frame Rate**: `30 FPS`
- **Duration**: `85.00s` (`2,550` frames) across 9 modular scenes
- **Animation Engine**: GSAP `3.15.1` (`DrawSVGPlugin`, `MotionPathPlugin`, `CustomEase`) seeking deterministically per frame via `useSceneTimeline`
- **Composition & Export**: Remotion `4.0.552` (Free License — eligible for ≤ 3 people)
- **Palette**: `#090909` · `#FFFFFF` · `#ED2830` · `#929292`
- **Typography**: Bundled `@fontsource/space-grotesk` & `@fontsource/inter`
- **Official Logo Asset**: Unmodified `assets/brand/Logo_white.png` (`3564 × 719` alpha master)

## Commands
```bash
cd brand-film
npm install

# Interactive Studio Preview (Play/Pause, Timeline, Scene Selector, Restart, VO Guide, Fullscreen)
npm run preview

# Official Remotion Studio (inspect all 10 compositions independently)
npm run studio

# Type check
npm run typecheck

# Render 1080p MP4 (1920x1080, 30fps, H.264)
npm run render:preview

# Render 4K Master MP4 (3840x2160, 30fps, H.264 CRF 18)
npm run render:4k
```

## Architecture
- `assets/brand/` — Official Sarvopaya logo masters (`Logo_white.png`, `Logo_black.png`, `icon_mark.png`, `Asset_3@4x-8.png`, `Asset_4@4x-8.png`)
- `assets/audio/` — Placeholder guide for final voiceover, music, and SFX WAV/MP3 files
- `src/config/theme.ts` — Resolution, palette, typography, easing, and brand asset constants
- `src/config/scenes.ts` — All 9 scenes, frame ranges, exact approved voiceover scripts, and timing cues
- `src/config/audio.ts` — Audio & SFX cue manifest (`enabled: false` until studio files are supplied)
- `src/lib/gsapTimeline.ts` — Deterministic paused GSAP timeline hook + seeded PRNG
- `src/components/Character/Character.tsx` — Canonical geometric founder rig (all 9 views & poses)
- `src/components/` — `DoodleLine`, `Typography`, `BusinessIcons`, `NetworkSystem`, `PortfolioCover`, `Transitions`
- `src/scenes/scene-01-vision` → `src/scenes/scene-09-brand-reveal` — 9 independent scene modules
- `src/composition/BrandFilm.tsx` — Master 85s composition + optional VO caption overlay
- `src/preview/` — Custom `@remotion/player` Studio Preview app
