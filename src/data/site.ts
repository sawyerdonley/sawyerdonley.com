/**
 * Single source of truth for identity and contact details.
 * Leave a field as an empty string to hide it everywhere on the site.
 * Never add a phone number or street address here.
 */
export const site = {
  name: 'Sawyer Donley',
  url: 'https://sawyerdonley.com',
  location: 'Dayton, Ohio',
  description:
    'Sawyer Donley studies business economics and finance at the University of Dayton. Research on bank funding data, machine-checked mathematics and research methods, and software prototypes.',

  email: 'donleys3@udayton.edu',
  github: 'https://github.com/sawyerdonley',
  linkedin: '', // PLACEHOLDER: add your LinkedIn profile URL
  orcid: 'https://orcid.org/0009-0006-1034-4773',
  arxiv: '', // optional: author page URL

  /** Served from /public. Replace the file to update the résumé. */
  resumePdf: '/sawyer-donley-resume.pdf',

  education: {
    school: 'University of Dayton',
    degree: 'B.S. in Business Administration',
    majors: 'Business Economics and Finance',
    graduation: 'Expected May 2028',
  },
} as const;

export type ProfileLink = { label: string; href: string; placeholder?: boolean };

/** Profile links that have a value, in display order. */
export function profileLinks(): ProfileLink[] {
  const all: ProfileLink[] = [
    { label: 'Email', href: site.email ? `mailto:${site.email}` : '' },
    { label: 'GitHub', href: site.github },
    { label: 'LinkedIn', href: site.linkedin },
    { label: 'ORCID', href: site.orcid },
    { label: 'arXiv', href: site.arxiv },
  ];
  return all.filter((l) => l.href);
}

/** Links still waiting for a value. Shown only in local development. */
export const pendingLinks = ['LinkedIn'].filter(() => !site.linkedin);
