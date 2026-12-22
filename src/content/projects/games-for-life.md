---
title: "Games for Life Website"
year: 2026
dates: "Sep 2026 – Dec 2026"
blurb: "A new website for Northeastern’s Games for Life lab, rebuilt around its games and made accessible for the older players it studies."
tags: ["information-design"]
tracks: ["design"]
category: "interfaces-experiences"
published: true
draft: false
stack:
  - WordPress
  - HTML and CSS
  - JavaScript
links:
  demo:
    href: "https://gamesforlife.sites.northeastern.edu/"
    label: "Live Site"
cover:
  # The live home page on launch day, 1440 wide with the scrollbar gutter cut,
  # framed at 16:9 so the card and the head show the same picture. The hero is
  # a video; this is the frame at 7.5 seconds, chosen for both faces.
  wide: "/media/games-for-life/home-desktop.webp"
  heroWhole: true
  tone: "dark"
  alt: "The Games for Life home page on a desktop screen: the lab’s logo and introduction over a video still of two smiling people playing a console game, with a red See our work button."
  caption: "The new home page, live since December 20, 2026."
quickFacts:
  - label: "Role"
    value: "Information architecture and web design"
  - label: "Outcome"
    value: "17-page website, launched December 20, 2026"
credits:
  skills:
    - Information architecture
    - Web design
    - Accessibility review
  tools:
    - WordPress block editor
    - HTML, CSS, and JavaScript
    - Chrome DevTools and Lighthouse
  team:
    - group: Website design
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
  note: "The research, data, findings, games, photos, and videos belong to the Games for Life team. I designed and built the site and verified every change. AI tools, including Claude Code, helped with parts of the code, content preparation, and design review."
  collapse: false
---

## A lab that makes games, presented as a list of papers

Games for Life is a Northeastern lab that studies play across the life span and makes games for older players. From September to December 2026 I worked there part-time on the lab's website, which launched in December, and on the design of its 2026 industry report, which has [its own case study](/work/games-for-life-report/).

When I joined, the site's navigation had five items: Home, Get Connected!, Publications, Our Team, and Contact Us. No page was given to the games. Four projects appeared partway down the home page, after a set of statistics and a mission statement.

I rebuilt the home page around what the lab makes. Video of players opens the page, and a row of featured work, with the games beside the reports, sits right below it. The games also got their own page in the navigation, and news now comes before the team.

<figure>
  <div class="compare">
    <img
      src="/media/games-for-life/home-before.webp"
      alt="Before: the old home page, with a five-item navigation and a long mission statement over a video still of two people playing a console game."
      width="1425"
      height="900"
      loading="lazy"
      decoding="async"
    />
    <img
      src="/media/games-for-life/home-after.webp"
      alt="After: the new home page, with the lab’s logo, a shorter introduction, a See our work button, and a seven-item navigation that includes Games and Research."
      width="1425"
      height="900"
      loading="lazy"
      decoding="async"
    />
    <input type="range" min="0" max="100" step="0.1" value="50" aria-label="Divider between the old home page, left, and the new one, right" />
  </div>
  <figcaption>Before and after: drag the handle to move between the old home page, on the left, and the new one, on the right.</figcaption>
</figure>

<figure>
  <div class="media-pair" data-stack style="--pair-split: 1.459fr 0.462fr">
    <img
      src="/media/games-for-life/home-featured.webp"
      alt="The Featured work row on the home page: cards for the game Restless, the 2025 industry report, and the game Brukel, with See all games and See all research buttons below."
      width="1425"
      height="977"
      loading="lazy"
      decoding="async"
    />
    <img
      src="/media/games-for-life/home-phone.webp"
      alt="The home page on a phone: the Games for Life logo, a Menu button, the lab’s introduction over a video still of a smiling older woman, and the See our work button."
      width="780"
      height="1688"
      loading="lazy"
      decoding="async"
    />
  </div>
  <figcaption>Featured work, just below the opening video, and the opening on a phone.</figcaption>
</figure>

<figure>
  <img
    src="/media/games-for-life/games.webp"
    alt="The Games page: a side menu for Digital Games and Board Games, and entries for Restless, Brukel, and Embrace, each with a screenshot, a short description, genre and platform tags, and for Brukel a list of awards."
    width="1425"
    height="1240"
    loading="lazy"
    decoding="async"
  />
  <figcaption>The Games page gives each game an entry with its genre, platform, and awards.</figcaption>
</figure>

## Collecting the team's past work

The old site showed only part of the team's work. I gathered every team member's public work related to the lab, going back to 2008, from papers, talks, and press coverage to games, awards, and grants, into one list of 95 resources that the team can maintain. I chose the 90 that went on the site and added them in batches, checking each batch on the page before the next. Where the old site already described a paper or article, I kept its text word for word, so the team's own descriptions stayed with each entry.

I checked links, dates, and author lists against Crossref, OpenAlex, and arXiv with scripts, and looked up by hand the dates those sources could not give. The old site had copied three news stories in full. In the Media now links to the originals.

I rebuilt the navigation around that list, from five items to seven tabs and 17 pages, and gave every research entry one format: a title linked to its source or DOI and matching the DOI record, the venue, the type, and the authors, with team members in bold.

<figure>
  <img
    src="/media/games-for-life/ia-before-after.webp"
    alt="Two columns. Old site, five items: Home, Publications, Our Team, Get Connected!, and Contact Us, each with an arrow to its new tab. New site, seven tabs and 17 pages: Home; Games, new, one page for digital and board games; Research, with Projects, Papers, Reports, Articles, Guides, Related Papers, and the 2025 report; News, new, with Updates &amp; Events, In the Media, and Talks &amp; Videos; Team, with Team, Affiliates and Partners, and Our Imperative; Get involved; and Contact."
    width="1872"
    height="860"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Each old item became one of the seven new tabs, and Games and News are new. Research pages are grouped by year, with recent key papers marked Featured.</figcaption>
</figure>

<figure>
  <div class="compare">
    <img
      src="/media/games-for-life/papers-before.webp"
      alt="Before: the old Publications page, a single column of entries with large underlined titles, author lines, and long descriptions."
      width="1425"
      height="1120"
      loading="lazy"
      decoding="async"
    />
    <img
      src="/media/games-for-life/papers-after.webp"
      alt="After: the new Papers page, with a side menu of research pages and years, and entries that each show a date, a linked title, the venue, the type, and the authors with team members in bold."
      width="1425"
      height="1120"
      loading="lazy"
      decoding="async"
    />
    <input type="range" min="0" max="100" step="0.1" value="50" aria-label="Divider between the old Publications page, left, and the new Papers page, right" />
  </div>
  <figcaption>Before and after: drag the handle to move between the old Publications page, on the left, and the new Papers page, on the right.</figcaption>
</figure>

## Designing for the people the lab studies

I assumed many of the site's readers are older adults, like the players the lab works with, and set rules for every page before polishing any one of them:

- Text at 18 px or larger, aiming for WCAG AA contrast
- Links and controls at least 44 px tall
- Focus rings for keyboard users only
- A pause button on the hero video, which starts paused when a visitor's system asks for reduced motion

I then checked 12 of the 17 pages against these rules on desktop and phone and fixed every miss.

<figure>
  <img
    src="/media/games-for-life/a11y-details.webp"
    alt="Four close-ups from the live home page: the navigation with a red focus ring around the Games tab; the introduction paragraph in large white text; the red See our work button; and the round pause button over the hero video."
    width="1872"
    height="1050"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Close-ups from the live home page: a 44 px tab with its keyboard focus ring, 24 px introduction text, a 51 px button, and the 48 px pause button.</figcaption>
</figure>

## The 2025 report, rebuilt for phones

The lab's 2025 industry report existed as a two-page-spread PDF, which is hard to read on a phone. I rebuilt it as a web page. The bar charts are now real tables that a script draws as bars, so screen readers and search engines get the numbers as text. Three charts had no printed values. I redrew them from the shapes in the PDF, so they look the same without adding numbers the report never gave.

Before the rebuild, I ran an AI design-review tool over the earlier web version. It suggested several changes, and I kept three: key findings at the top in the report's own wording, a contents bar that marks the current section, and no table repeating a chart.

<figure data-width="prose">
  <div class="media-pair" style="--pair-split: 1fr 1fr">
    <img
      src="/media/games-for-life/report-phone-top.webp"
      alt="The top of the 2025 report web page on a phone: the report title, a Get the full report link, the cover, and a Back button beside a Contents menu."
      width="780"
      height="1688"
      loading="lazy"
      decoding="async"
    />
    <img
      src="/media/games-for-life/report-phone-chart.webp"
      alt="A bar chart on the report page on a phone: platform preference for Mobile, Console, PC, and VR, each bar labeled with its percentage."
      width="780"
      height="1688"
      loading="lazy"
      decoding="async"
    />
  </div>
  <figcaption>The report on a phone: its opening, left, and a bar chart drawn from a table, right. The data and wording are the team’s.</figcaption>
</figure>

## Making the site easy to hand over

The site had to outlast my contract. Early pages each carried their own copy of the styles and scripts, and one change had to be made 17 times. I moved all of it into two shared WordPress patterns: teammates now edit ordinary blocks, and one change to the style pattern reaches every page. Stored page content fell from 1,977 KB to 295 KB.

I tested the merged version on all 17 pages at 17 screen widths, in every interaction state, on desktop and touch screens, and repeated six of the widths with reduced motion. The test found seven regressions, and I fixed all of them before launch.

<div class="media-pair" data-stack style="--pair-split: 1fr 0.896fr">
  <figure>
    <img
      src="/media/games-for-life/handoff-patterns.webp"
      alt="Before: seventeen page tiles, each holding its own copy of styles and scripts, 1,977 KB of stored page content. After: two shared WordPress patterns, a style pattern and a script pattern, used by every page, 295 KB."
      width="900"
      height="900"
      loading="lazy"
      decoding="async"
    />
    <figcaption>The styles and scripts moved out of every page into two shared patterns.</figcaption>
  </figure>
  <figure>
    <img
      src="/media/games-for-life/handoff-tests.webp"
      alt="A grid of 17 pages by 17 screen widths. Each cell was tested in five states, default, hover, keyboard focus, press, and open menu, on desktop and on touch screens, with six widths repeated under reduced motion. Seven regressions were found and fixed before launch."
      width="900"
      height="1004"
      loading="lazy"
      decoding="async"
    />
    <figcaption>The test covered 289 page and width pairs, each in five interaction states.</figcaption>
  </figure>
</div>

I launched the new site on December 20, 2026. Before switching, I archived the old site. The two WordPress sites have no tool to copy pages between them, so I rebuilt the 17 pages and the two shared patterns on the live site one at a time. A logged-out comparison with the staging copy then matched element by element. I also wrote a handoff guide covering how the pages and patterns fit together, which IDs belong to which page, and what not to delete.
