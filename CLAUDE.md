# Appstorius Site - Project Memory

## Overview
**Appstorius.com** is Arnold's digital calling card - a portfolio showcasing software craftsmanship through interactive experiences. The site itself demonstrates the ethos: "shaping ideas into reality" with a playful yet professional Tron-style Light Cycles game as the background.

## Vision
This is a **scalable portfolio** designed to grow. Projects are organized into expandable categories:

### Educational
Apps focused on learning and skill development
- **Spelling Practice** (spelling.appstorius.com) - Interactive spelling app for children
- *Future: More learning tools*

### Health & Safety
Tools for workplace safety and compliance
- **Risk Assessment** (coming soon) - Digital dynamic risk assessment forms
- *Future: Toolbox talks, permits to work, safety audits*

### Future Categories
- **Productivity** - Time management, workflow tools
- **Games** - Interactive entertainment projects

## Tech Stack
- **Framework**: RWSDK (RedwoodSDK) on Cloudflare Workers
- **Frontend**: React with TypeScript
- **Styling**: Tailwind CSS
- **Font**: Orbitron (Google Fonts) for cyber/futuristic look

## Deployment
```bash
pnpm run release
```
This runs `wrangler deploy` and deploys to:
- Workers URL: https://appstorius-site.slowscope.workers.dev
- Custom domain: appstorius.com (configured in Cloudflare dashboard)

## Key Features

### Light Cycles Game (LightCycles.tsx)
- Red vs Blue AI cycles playing Tron-style game
- Player can take control of red cycle with Arrow keys or WASD
- Sophisticated AI with space evaluation, hunting, and trap tactics
- DPI-aware canvas for sharp rendering on retina/mobile displays

### Rorschach Mode (RorschachOverlay.tsx)
- Toggle with 'R' key or tap button (bottom-right corner)
- 6 pattern templates: butterfly, figures, bat, mask, splatter, spider
- Patterns auto-cycle every 8 seconds
- Ink blots follow light cycle trails
- Mirror effect: right side appears first, left copies (lighter)
- Painterly watercolor effect with gradients and outlines
- Handwritten "shaping ideas into reality" title (Caveat font)

### HUD Menu (HudMenu.tsx)
- Burger menu: top-left on desktop, below score on mobile
- "1UP" indicator that explodes when player takes control
- Projects list with color-coded cards
- Contact section with email reveal

### Mode Toggle Button
- Bottom-right corner, works on mobile
- Ink blot icon (enter Rorschach) / Grid icon (return to Light Cycles)

## Mobile Considerations
- DPI scaling on both canvases (LightCycles + RorschachOverlay)
- Game reset uses `window.innerWidth/Height` not scaled canvas dimensions
- Burger menu positioned below score area on mobile (`top-16 md:top-4`)
- Touch-friendly mode toggle button

## Project Structure
```
src/app/
├── pages/
│   └── Home.tsx          # Main page, state management
├── components/
│   ├── LightCycles.tsx   # Tron game canvas
│   ├── RorschachOverlay.tsx  # Ink blot mode
│   ├── HudMenu.tsx       # Burger menu + projects
│   └── TextTracer.tsx    # Intro animation
```

## Colors
- Red cycle: #ff3366
- Blue cycle: #3388ff
- Teal UI: #00c8c8
- Green accent: #00ff88
- Background: #0a0a0f

## Credits
- Powered by [RedwoodSDK](https://rwsdk.com) - React framework for Cloudflare Workers
