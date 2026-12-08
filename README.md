# Exora Solutions — Website

A modern, multi-page React + Vite website built from the **Company Profile.pdf** in this folder. All company copy, the seven solution pillars with their full service lists, the reasons to partner, tagline and telephone numbers are used as-is from the profile.

## Pages (client-side routed)

| Route | Page |
| --- | --- |
| `/` | Home — animated hero slideshow with HD video, pillar teaser cards, stats |
| `/about` | About — company position statement, visual story, stats |
| `/solutions` | Solutions — seven interactive pillar cards with service detail dialogs |
| `/education` | Education — video feature and learning solution groups |
| `/why` | Why Exora — five reasons to partner |
| `/contact` | Contact — enquiry form and phone numbers |

Every page load and page navigation shows a clean animated loader (brand mark, progress line and percentage), with a faster compact version between routes. Navigation uses React Router, so page changes are instant and scroll resets to the top.

The header, footer, mobile menu, page loader and favicon all use the exact `logo.png` you added in `public/images`. On dark surfaces the logo is brightened with a CSS filter so the original artwork stays legible; the favicon is a square crop of that same logo on a light tile.

## Brand identity

Colours were sampled directly from the logo and cover artwork in the company profile:

| Token | Hex | Use |
| --- | --- | --- |
| Violet (logo) | `#7B45D3` | Primary brand / headings |
| Orange (back cover) | `#F47920` | Primary accent / CTAs |
| Gold (logo accent) | `#F5C139` | Secondary accent |
| Deep purple-black | `#100020` | Dark sections / backgrounds |

## Features

- Animated page loader on first load and on every route change
- Full-screen hero slideshow with a looping HD office video, Ken Burns image slides, progress indicators, pause/play, arrows and keyboard navigation
- Seven solution pillar cards with full service lists in accessible detail dialogs
- Scroll-triggered reveals, animated statistics, sticky header, active nav states, mobile menu and back-to-top
- Mobile-first UX: 44px tap targets, 16px form inputs (no iOS zoom), safe-area spacing, bottom-sheet service dialogs, and lighter 960px videos on small screens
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
