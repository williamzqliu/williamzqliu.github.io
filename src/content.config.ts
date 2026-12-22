import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * A link is normally just its address: the kind supplies the label, so every
 * demo across the site reads the same way. Some links are named things rather
 * than kinds of thing — a poster shown at one conference, a feature written by
 * one institute — and calling those `Poster` and `Spotlight` throws away the
 * part that matters. Those carry their own label.
 */
const link = (address: z.ZodType<string>) =>
  z.union([address, z.object({ href: address, label: z.string() })]);

// Adding a project is one markdown file in src/content/projects/ —
// the schema is validated at build time, so bad frontmatter fails the build
// rather than shipping.
const projects = defineCollection({
  // Files prefixed with `_` are ignored, which is a second escape hatch
  // alongside `draft: true`.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    dates: z.string(),
    /* A cap, not a target. Three lines is what the card is built for, and
       roughly 125 characters is what three lines hold at its narrowest, which
       is a phone or the two-column listing at 1024. The ceiling allows a
       fourth line where a sentence is worth it.

       160, measured rather than guessed: at 375 and at 1024, Inside the
       Institution's 134 characters, Citing Less Critically's 137 and
       Barboard's 158 all land on four lines, and at 1280 all three fit in
       three. The old 140 was inside the same band, not at its edge. */
    blurb: z.string().max(160),
    /* Subject, not status. `information-design` is stored hyphenated and
       displayed with a space — a value with a space in it would need quoting
       in every frontmatter file. */
    tags: z.array(z.enum(['networks', 'interactive', 'narrative', 'information-design'])),
    tracks: z.array(z.enum(['design', 'engineering'])).min(1),
    /* The one public category a main project is filed under on /work. One
       each, by the main kind of work, while `tags` stay free to say what else
       a project shows. Required for every project that is not archived:
       checked below, since it depends on `archive`. Where each project sits
       in the lists is not here: see SELECTED_ORDER and MAIN_ORDER in
       lib/projects.ts. */
    category: z.enum(['data-research', 'interfaces-experiences', 'visual-storytelling']).optional(),
    /* Portfolio status, kept separate from the subject tags: archived work is
       reachable but never mixed into the primary view. */
    archive: z.boolean().default(false),
    /* What the archive row calls this project, where `tags` would be too
       coarse to be useful. The four tag values are a filter vocabulary shared
       across the site, so `interactive` has to cover a projection
       installation, an AR reading aid and a game system; the archive row is
       one line and can afford to be specific. Display only: the filters still
       read `tags`. */
    archiveLabel: z.string().optional(),
    draft: z.boolean().default(false),
    /* The publication gate, and the one thing that decides whether a project
       reaches the deployed site. It defaults to false on purpose: a project
       that has not been through its editorial pass cannot go public by
       omission, only by someone writing `published: true` after reading both
       its card and its case study.

       Not the same thing as `draft`, which says a file should not build at
       all. This is the narrower case: a file that builds, is edited locally,
       and is simply not ready to be read yet. */
    published: z.boolean().default(false),
    /* A card for work that is under way and has no case study yet. The row
       shows on the homepage and /work like any other, with a plain plate in
       place of the cover and `Coming soon` in its top-right corner. Leave the
       body empty: with no prose there is no page and no link, so the card
       cannot lead to a page that is not there. */
    comingSoon: z.boolean().default(false),
    /* The long-form case study is the default: a numbered narrative with a
       contents rail beside it. A small visual project is the other shape —
       show the artifact, say how to read it, show enough iteration to prove
       judgement, stop. Two sections do not need a rail, and the rail is more
       interface than the navigation is worth. Opt in per project; every other
       project renders exactly as it did. */
    compact: z.boolean().default(false),
    stack: z.array(z.string()).default([]),
    /* Presentation order lives in lib/projects.ts, not here. `paper`,
       `poster` and `thesis` take a path as well as a URL, because those are
       often files in public/ rather than somewhere else on the web. */
    links: z
      .object({
        demo: link(z.url()).optional(),
        thesis: link(z.string()).optional(),
        paper: link(z.string()).optional(),
        poster: link(z.string()).optional(),
        spotlight: link(z.url()).optional(),
        code: link(z.url()).optional(),
      })
      .default({}),
    cover: z.object({
      wide: z.string(),
      /* The card for where the row does not zoom: touch screens, and reduced
         motion. A card composed for the 1.1 hover zoom (a screenshot set on a
         plate at 1/1.1 so the zoom brings it to the full frame) has nothing to
         grow into there, so it names the plain picture here. Leave it out and
         every device gets `wide`. */
      wideStill: z.string().optional(),
      /* Art direction for the case study head, both optional. The listing card
         always uses `wide`; a hero that needs a different composition — a
         portrait project, an installation view, a wide arrangement of details
         — supplies its own, and falls back to `wide` when it does not. */
      heroWide: z.string().optional(),
      heroMobile: z.string().optional(),
      /* The head crops to a banner, which is what a photograph or a screen
         wants. A drawn artifact is the other case: a unit chart cropped to
         2.1 : 1 loses the composition that is the whole point of counting it.
         Set true and the head takes the picture's own proportions at full
         column width instead. */
      heroWhole: z.boolean().default(false),
      /* No picture in the head at all. For a project whose opening image is
         really several images with something between them, which the head's
         single `<img>` cannot express: the row goes at the top of the body
         instead, where the article's own media patterns can build it. */
      heroInBody: z.boolean().default(false),
      tone: z.enum(['dark', 'light', 'neutral']),
      /* Case study heads open in the viewer like every other picture on the
         page, because a cover is usually the project's own artwork and there
         is more of it than the column prints. Set false where enlarging it
         shows nothing: a generated or purely illustrative opener has no
         detail to go and look at. */
      zoom: z.boolean().default(true),
      alt: z.string(),
      /* Printed under the case study head. `alt` says what the picture is for
         a reader who cannot see it; this says what it shows to one who can. */
      caption: z.string().optional(),
    }),
    quickFacts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    /* The end credits. Source order is the presentation order in every list —
       nothing here is sorted, because the order is the editorial decision. The
       caps on skills and tools are the point of putting them in the schema:
       five is a curated list, and a sixth fails the build rather than quietly
       turning the block into a resume. Role is deliberately absent — it is
       already in `quickFacts`. */
    credits: z
      .object({
        skills: z.array(z.string()).max(5).default([]),
        tools: z.array(z.string()).max(5).default([]),
        team: z
          .array(z.object({ group: z.string().optional(), people: z.array(z.string()).min(1) }))
          .default([]),
        /* The row is labelled `Team` unless the project says otherwise. A solo
           project with someone who advised on it is not a team, and the label
           would claim a collaboration that did not happen. */
        teamLabel: z.string().optional(),
        specialThanks: z.array(z.string()).default([]),
        note: z.string().optional(),
        /* Attribution normally sits behind one disclosure. Set false where
           there is too little behind it to be worth closing. */
        collapse: z.boolean().default(true),
      })
      .optional(),
  }).refine((data) => data.archive || data.category !== undefined, {
    message: 'A project that is not archived needs a `category`.',
    path: ['category'],
  }),
});

export const collections = { projects };
