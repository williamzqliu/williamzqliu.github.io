---
title: "Games for Life 2026 Industry Report"
year: 2026
dates: "Oct 2026 – Dec 2026"
blurb: "Design of a 28-page industry report on how older adults play, from a reusable Figma template to a chart color system checked for color blindness."
tags: ["information-design"]
tracks: ["design"]
category: "data-research"
published: true
draft: false
stack:
  - Figma
  - Python
cover:
  # The report is under embargo until its release, so the card shows the 28
  # pages as wireframes, laid out as reader spreads: backgrounds kept, text
  # drawn as bars, photos and charts as gray blocks. No report content.
  wide: "/media/games-for-life-report/card.webp"
  heroWhole: true
  tone: "light"
  alt: "The 28 pages of the report as wireframes, arranged as facing pages in four rows: navy, white, light blue, yellow, and red backgrounds, with text drawn as gray bars and photos and charts as gray blocks."
  caption: "The 28 pages as wireframes, since the report itself is under embargo until its release."
quickFacts:
  - label: "Role"
    value: "Report design and data visualization"
  - label: "Outcome"
    value: "28-page report and a reusable Figma template; release planned for GDC 2027"
credits:
  skills:
    - Editorial design
    - Data visualization
    - Color systems
    - Accessibility review
  tools:
    - Figma
    - Python
  team:
    - group: Report design and data visualization
      people:
        - Zhuoqi Liu
    - group: Supervising
      people:
        - Bob De Schutter
    - group: Advising
      people:
        - Leanne Chukoskie
        - Celia Pearce
        - Casper Harteveld
        - Miso Kim
  note: "The research, data, findings, photos, and final text belong to the Games for Life team. I led the report’s design and data visualization, building the template and color system, making design decisions, and reviewing and verifying every chart against the team’s data throughout the process. AI tools, including Claude Code, supported parts of the text drafting, chart production, data checks, and Figma reorganization."
  collapse: false
---

## A template for the second edition

Games for Life published its first industry report in 2025: the SAGE 2025 Industry Report, written for game developers on how adults aged 50 and older play. From October to December 2026 I designed the second edition, alongside the lab's new website, which has [its own case study](/work/games-for-life/). The 2026 report is under embargo until its release, expected at GDC 2027 in March, so the figures on this page are illustrations with placeholder content. The finished pages will be added after the release.

The 2025 edition left no design source file that could be reused, so the 2026 edition needed a new template. I designed it in Figma: 28 US Letter pages on a 12-column grid, a multiple of four so the report can be printed as a stapled booklet. Every page is built from shared text styles and color variables, so the next edition can start from the same file. The research and data are the team's, and Bob De Schutter, who supervised my work, had the final say on the text.

<figure>
  <img
    src="/media/games-for-life-report/grid-spread.webp"
    alt="Two facing report pages as wireframes, with twelve pink columns on each page. Headings and text bars, three text columns, gray chart blocks, and highlighted note boxes all start and end on column edges."
    width="1872"
    height="1252"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Pages 10 and 11 as wireframes, with the grid shown in pink: 12 columns of 32 pt, 12 pt apart, inside 48 pt margins.</figcaption>
</figure>

## Six rounds of review with Bob

Bob and I worked in short loops. He reviewed the report six times between mid-November and mid-December, first as a text draft and then as laid-out pages. For each round I mapped every comment to the page it affected, changed the pages, and sent back one merged PDF so the next review started from the whole book. The analysis itself was updated while the pages were being laid out, so every chart had to be rebuilt from newer data at least once.

<figure>
  <img
    src="/media/games-for-life-report/review-rounds.webp"
    alt="A timeline of six review rounds: November 18, a text draft with comments in the draft; December 1, first sample pages; December 4, pages 1 to 17 with new analysis; December 7, updated written notes; December 10, a review meeting on pages 1 to 17; December 15, all 28 pages."
    width="1872"
    height="461"
    loading="lazy"
    decoding="async"
  />
  <figcaption>The six review rounds, from the text draft in November to all 28 pages in December, without the comments themselves.</figcaption>
</figure>

## One color system for every chart

I set up the report's colors as Figma variables: 43 swatches in ramps, plus 26 named roles such as body text, surfaces, and each chart series, and every page draws from them. Charts that compare two groups use purple and teal. The first purple ramp looked heavier than the teal at the same step, so I recalculated it in OKLCH, a color space built around how light a color looks, until each pair of steps matched in lightness and saturation.

<figure>
  <img
    src="/media/games-for-life-report/oklch-ramps.webp"
    alt="Three rows of six color swatches: a teal ramp, the purple ramp before correction, and the purple ramp after. Each swatch lists its OKLCH lightness and chroma; after correction, each purple step matches the teal step above it."
    width="1872"
    height="856"
    loading="lazy"
    decoding="async"
  />
  <figcaption>The purple ramp before and after it was matched to the teal ramp in OKLCH lightness and chroma.</figcaption>
</figure>

I then ran the whole book through a color-blindness simulation (the Brettel 1997 model used by common simulators). It showed that two dark reds and one gold were the weak points. I compared fix options side by side and adjusted those three values, so key text stays at a 4.5:1 contrast ratio or better under each of the three types of color blindness simulated.

<figure>
  <img
    src="/media/games-for-life-report/color-vision-check.webp"
    alt="The same placeholder stacked column chart and note box shown four times: normal vision, protanopia, deuteranopia, and tritanopia. Numbered markers point to white text on two dark reds and gold text on light yellow, and each panel lists the three contrast ratios, all at 4.5:1 or above."
    width="1680"
    height="2292"
    loading="lazy"
    decoding="async"
  />
  <figcaption>A placeholder chart under normal vision and three simulated types of color blindness. The markers show the two reds and the gold that were adjusted, with their contrast ratios in each panel.</figcaption>
</figure>

## Checking every chart against the data

I checked every chart against the team's analysis file. Wherever a draft and a newer file disagreed, I followed the newer file and noted what it replaced. When Bob's feedback changed wording or numbers, I applied his latest text exactly and did not rewrite the findings.

Some of the decisions are only a point wide. Segments in a stacked bar are separated by exactly 1 pt, even when the segment widths fall on fractions. Percentage labels inside bars are centered and then moved 1 pt to the right, because the % sign pulls the visual center left. Every size and position in the file is a whole number or a half, aligned to the page guides.

<figure>
  <img
    src="/media/games-for-life-report/one-point-detail.webp"
    alt="A placeholder stacked bar with three segments labeled XX%. Two enlarged details show the 1 pt white gap between segments and a label moved 1 pt right of the segment’s center."
    width="1872"
    height="751"
    loading="lazy"
    decoding="async"
  />
  <figcaption>A stacked bar with placeholder values, enlarged to show the 1 pt gap between segments and the 1 pt shift of a percentage label.</figcaption>
</figure>

## Handing over the file

Before my role ended in December, I reorganized the Figma file so the team could edit it without me. Each of the 28 pages is now a component in page order, and a separate page holds instances that export single pages, reader spreads, and a booklet imposition for printing. The style guide page, the color variables, and the text styles are documented in English. I also wrote a Figma manual for the team, a folder guide, a photo list with the Adobe Stock IDs, and a reference list.

<figure>
  <img
    src="/media/games-for-life-report/figma-structure.webp"
    alt="A diagram of the Figma file. A pages panel lists Edits, Final, and Style guide. Edits holds 28 page components as wireframes in two rows; Final shows the same pages as single pages, reader spreads, and booklet sheets; the style guide shows color ramps and text-style bars."
    width="1872"
    height="956"
    loading="lazy"
    decoding="async"
  />
  <figcaption>How the Figma file is organized: one component per page, instances that export the report three ways, and the style guide, with the pages shown as wireframes.</figcaption>
</figure>
