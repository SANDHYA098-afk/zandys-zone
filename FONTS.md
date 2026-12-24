# Fonts for Zandy's Zone

Every font suggested for the site so far, what was used for each, and where things stand. Newest first.

## In use now

Two free fonts from Google Fonts, paired like your "Game Paused" reference: a chunky pixel heading over a round sans.

- **Headings: Jersey 15** ([Google Fonts](https://fonts.google.com/specimen/Jersey+15))
  - Heavy pixel letters with softly stepped corners.
  - It has one weight only, so `--display-weight` is 400 and bold is never faked.
  - Its letters are small for their size, so the big headings were scaled up by about 20%.
- **Everything else: Montserrat** ([Google Fonts](https://fonts.google.com/specimen/Montserrat))
  - A round geometric sans, matching the small "Game Paused" pill text. It covers body text, menu, buttons and chips.
  - It comes in weights 100–900.
- **Close alternatives:**
  - Headings: *Jersey 10* (a bit narrower), *Pixelify Sans* bold (lighter).
  - Text: *Poppins*, *Urbanist*.

## History

| # | Your reference | What the site used | Free? | Status |
|---|----------------|--------------------|-------|--------|
| 5 | "Game Paused": chunky pixel heading plus a round sans | Jersey 15 (headings) + Montserrat (text) | Yes | **In use** |
| 4 | "Have a project in mind? Let's talk!" (narrow serif) | Libre Caslon Condensed, headings semibold | Yes | Replaced by #5 |
| 3 | **RetroPix** ("Mechanism"): thin pixel font, 1-pixel strokes | DotGothic16 (Tiny5 tried first, too heavy) | Yes | Replaced by #4 |
| 2 | **Score**: chunky pixel font | Pixelify Sans | Yes | Replaced by #3 |
| 1 | **TRT Lancelot** (True Type Lab), headings only | Barlow Condensed for headings and Inter for text, as stand-ins; Lancelot's file was never added | Lancelot is paid; the stand-ins are free | Replaced by #2 |

### Details

**4. Narrow serif → Libre Caslon Condensed** ([Google Fonts](https://fonts.google.com/specimen/Libre+Caslon+Condensed))
- The reference didn't name its font.
- Libre Caslon Condensed was the closest of ten free serifs compared. It has tall, narrow letters and weights 400–700.
- Headings were set to semibold (600) to match the reference's stroke, with body text in regular.
- **Runner-up:** *Instrument Serif*, which is lighter and has one weight only.

**3. RetroPix → DotGothic16** ([Google Fonts](https://fonts.google.com/specimen/DotGothic16))
- RetroPix is a paid font.
- DotGothic16 matched its thin, square, one-pixel-stroke letters best out of ten free pixel fonts compared.
- It has one weight only, so headings were as thin as the text.
- **Runner-up:** *VT323*, a monospaced terminal look.
- **Rejected:** *Tiny5* (too bold); *Silkscreen* (capitals only); *Jersey 10* and *Micro 5* (heavy).

**2. Score → Pixelify Sans** ([Google Fonts](https://fonts.google.com/specimen/Pixelify+Sans))
- Score is a paid font.
- Pixelify Sans is the closest free match: chunky, slightly rounded pixel letters with weights 400–700.
- Its letters are wide, so the big desktop headings were scaled down by about a quarter. Those sizes are still in place.

**1. TRT Lancelot** (True Type Lab)
- Chosen for headings at the start, but its font file was never provided.
- Until then, headings showed in *Barlow Condensed* and body text in *Inter*.

## Switching fonts later

- **Google Fonts:** change the import and the one font line in `zandyszone/app/layout.tsx`. The site's two font settings, `--font-display` (headings) and `--font-sans` (text), both point at the font loaded there. Heading weight is `--display-weight`. All three are at the top of `zandyszone/app/globals.css`.
- **A bought font (e.g. Score, RetroPix, Lancelot):** put the `.woff2` file in `zandyszone/public/fonts/` and add an `@font-face` rule in `globals.css`. Then point `--font-display` and/or `--font-sans` at it.
