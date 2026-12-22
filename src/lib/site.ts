// Who the site belongs to and how it names itself, in one place. The header,
// the page titles, the footer and the meta description read from here, so a
// change of name, address or profile is one edit. The site's own address is
// not repeated: it is `site` in astro.config.mjs, which Astro exposes to code
// as `import.meta.env.SITE`.
//
// Not everything that spells the name belongs here. Copy (the greetings, the
// About text, alt text) says what it says, and a publication's author list is
// a record of the paper, not of the site. File names already sent out, such as
// the résumé PDF, are addresses and stay as they are.

export const SITE = {
  /** The name on titles, the footer and anything formal. */
  name: 'Zhuoqi Liu',
  /** The name in the header, with the name people can call me by. */
  displayName: 'Zhuoqi (William) Liu',
  /** What the home page is, for its share title. */
  tagline: 'Designer and developer',
  /** The one contact address, written out in the footer. */
  email: 'zhuoqi@williamzqliu.com',
  /** Profiles linked from the footer, in order. GitHub is parked for now:
      the case studies link to their own repositories, so the profile is not
      the only way in. Restore it with
      { label: 'GitHub', href: 'https://github.com/williamzqliu' }. */
  profiles: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/william-zqliu' }],
} as const;

/**
 * The picture a link preview shows for pages without one of their own: the
 * home page, Work, About, Resume, and a case study whose covers are all loops.
 * A still in public/, with its alt text; the build makes the preview copy.
 * Unset, those pages share without a picture.
 */
export const SHARE_IMAGE: { src: string; alt: string } | undefined = undefined;

/** Between a page's own title and the site name, in the browser tab. */
export const TITLE_SEPARATOR = ' | ';

/** A page's tab title: its own name first, so tabs can be told apart. */
export function pageTitle(title: string): string {
  return `${title}${TITLE_SEPARATOR}${SITE.name}`;
}

/** The home page's tab title, which is the site's name rather than a page's. */
export const HOME_TITLE = `${SITE.name}’s Portfolio`;

/** The home page's share title: the name, then what the site is. */
export const HOME_SHARE_TITLE = `${SITE.name}${TITLE_SEPARATOR}${SITE.tagline}`;
