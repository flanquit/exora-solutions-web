# Exora Solutions — Website

A modern, responsive React + Vite website built from the **Company Profile.pdf** in this folder. All company copy, the seven solution pillars, service lists, reasons to partner, tagline and telephone numbers are used as-is from the profile.

## Brand identity

Colours were sampled directly from the logo and cover artwork in the company profile:

| Token | Hex | Use |
| --- | --- | --- |
| Violet (logo) | `#7B45D3` | Primary brand / headings |
| Orange (back cover) | `#F47920` | Primary accent / CTAs |
| Gold (logo accent) | `#F5C139` | Secondary accent |
| Deep purple-black | `#100020` | Dark sections / backgrounds |

## Features

- Animated page loader with brand mark, progress counter and curtain transition
- Full-screen hero slideshow with a looping HD office video, animated Ken Burns image slides, progress indicators, pause/play, arrow and keyboard navigation
- Seven interactive solution pillar cards with full service lists in accessible detail dialogs
- Video spotlight for Education Technology & Learning Solutions
- Scroll-triggered reveals, animated statistics, sticky header, mobile menu, back-to-top
- Enquiry form (front-end demo — connect it to your email/CRM to receive submissions)

## Images & video

Free stock photography and footage from [Pexels](https://www.pexels.com) (free for commercial use), downloaded into `public/images` and `public/videos` so the site loads quickly and works without third-party hotlinking.

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```
