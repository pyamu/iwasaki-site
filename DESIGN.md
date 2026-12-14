# Design notes

One page for Dr. Julie Iwasaki's patients: call the office, find it, print the new patient forms, check insurance, and learn who she is.

## Direction

Friendly and local, like the community health sites of the South Bay (Richstone Family Center, NAMI South Bay): real photos, color blocks, rounded buttons and plain, warm words. Every color comes from her logo and business card: the wordmark blue for buttons and links, the soft blue wave from the bottom of her card across the top of the page, a pale tint of that wave, and a deep navy footer. The silver of the J stays in the logo only.

Real practice-site habits it keeps: the phone number at the top, a plain row of links, her portrait in the first screen, an address block with phone and fax, a map, and a short footer with the phone number.

## Color

| Token | Value | Role |
|---|---|---|
| `--blue` | `#1d78a8` | The wordmark blue: buttons, links, heading rules |
| Wave | `images/wave.svg`, blues `#dceff9` to `#8cc7e8` | Along the bottom of the top section, fading into white |
| `--blue-deep` | `#155f87` | Hover, small headings |
| `--sky` | `#e3f1fa` | The New patients and Insurance band |
| `--navy` | `#0e3a55` | The footer and the notice bar |
| `--paper` | `#ffffff` | Everything else |
| `--ink` | `#26323b` | Text and headings |
| `--ink-soft` | `#55616b` | Notes and labels |
| `--line` | `#d6e2ea` | Thin rules in the hours table and the training list |

No dark mode. Contrast: ink on white 12:1, blue on white 4.8:1, white on the blue band 4.8:1 or more.

## Type

- **Her logo** keeps its own face, EB Garamond, in the logo image (the J with her name). No other text uses it.
- **Libre Franklin** for everything else: headings, text, buttons, labels. It's a revival of Franklin Gothic, the classic American typeface of newspapers and signs, so it reads as established, professional and very legible, and it isn't one of the fonts AI-made sites lean on (Inter, Geist, DM Sans, Work Sans and the like).

| Use | Desktop | Phone |
|---|---|---|
| Page heading (600) | 52px / 1.1 | 34px |
| Section heading (600) | 34px / 1.15 | 27px |
| Introduction (400) | 19px / 1.6 | 18px |
| Body (400) | 17px / 1.65 | 17px |
| Small headings, buttons (600) | 15–16px | 15–16px |
| Notes, footer | 14–15px | 14–15px |

Headings are tightened slightly (letter spacing −0.02em). Sentence case everywhere; the only capitals are the ones in her logo.

## Layout and spacing

Steps of 8px: 8, 16, 24, 32, 48, 64, 96. The page is at most 1200px wide. Sections are 96px tall at the top and bottom (64px on phones).

1. White header: logo, links, a blue "Call" button, and a thin gray line under it.
2. Blue band: headline, introduction, "Now accepting new patients", the call and forms buttons, the lunch closure note; her portrait in a white frame on the right.
3. About, on white: heading and bio on the left, education and training on the right.
4. New patients and Insurance, side by side on the pale blue band.
5. Hours and location, on white: address and directions on the left, the hours table on the right, then the office photos and the map.
6. Navy footer: white logo, phone and fax, then the copyright and the date of the last update.

Section headings are plain, with no decoration under them. Buttons are fully rounded. Photos and the map have rounded corners and no frame or shadow. The full call button appears only in the header and the first screen; elsewhere the number is a plain link. On phones, the filler photo in the portrait spot is hidden until her real headshot replaces it.

## Photos

- Headshot: taller than wide, in the frame on the blue band. Until it's ready, a filler photo of the Palos Verdes coast holds the spot. Never a stock photo of a person standing in for her.
- Office photos: two or three wide photos above the map. Right now two stock fillers.
- The fillers are free photos from Unsplash (credits in README.md).
- No icons or illustrations.
