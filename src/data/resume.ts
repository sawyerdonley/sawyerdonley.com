/**
 * Résumé content for /resume/. Source: résumé PDFs dated 18 December 2026
 * (general and research versions). The phone number is deliberately omitted.
 *
 * After editing, regenerate the PDF with `npm run resume:pdf`
 * (or replace public/sawyer-donley-resume.pdf with an approved file).
 */

export type ResumeItem = {
  title: string;
  org?: string;
  place?: string;
  dates: string;
  note?: string;
  bullets: string[];
  href?: string; // internal link to a case study
};

export const updated = 'December 2026';

export const education = {
  school: 'University of Dayton',
  place: 'Dayton, OH',
  degree: 'Bachelor of Science in Business Administration',
  majors: 'Double major in Business Economics and Finance',
  dates: 'Expected May 2028',
  coursework: [
    'Econometrics (ECO 441), grade A',
    'Intermediate Microeconomic Analysis',
    'Intermediate Macroeconomic Analysis',
    'Statistics for Business Analytics II',
    'Financial Management',
    'Operations & Supply Management',
  ],
};

export const research: ResumeItem[] = [
  {
    title: 'Independent Economics Researcher',
    dates: 'Oct 2026 – Present',
    note: 'Reciprocal deposits, bank reporting and funding costs',
    href: '/research/reciprocal-deposits/',
    bullets: [
      'Analyze FFIEC Call Report data in Stata, within an AI-assisted research workflow, drawing on 132,239 bank-quarter observations across 4,579 U.S. banks.',
      'Apply panel fixed-effects regression, bank-clustered inference and sensitivity analysis to examine relationships between deposit composition and funding costs.',
      'Audit reporting definitions and measurement assumptions, document limitations and revise preliminary conclusions when evidence does not support them.',
      'Research selected by Professor John Ruggiero for inclusion in AI Research in Economics and Business, Volume I.',
    ],
  },
  {
    title: 'College Fed Challenge',
    org: 'University of Dayton',
    dates: 'Sep – Oct 2026',
    bullets: [
      'Collaborated on macroeconomic analysis, financial conditions and monetary policy recommendations as a member of the university team.',
    ],
  },
];

export const projects: ResumeItem[] = [
  {
    title: 'FoleyRoom',
    org: 'AI Builders Challenge (IBM SkillsBuild), Wildcard track',
    dates: 'Dec 2026',
    href: '/projects/foleyroom/',
    bullets: [
      'Built an AI-guided audio production workstation with IBM Bob, Gemini and TypeScript to help filmmakers identify sound cues, record original audio and export synchronized soundtracks.',
      'Verified the archived prototype with 37 passing automated tests and TypeScript/build checks; deployed an interactive replay requiring no account or API key.',
    ],
  },
  {
    title: 'CHROMA',
    org: 'Handshake AI Skills Studio × Figma challenge',
    dates: 'Dec 2026',
    href: '/projects/chroma/',
    bullets: [
      'Developed an interactive art-to-music prototype with custom artwork uploads, playback and MIDI export.',
    ],
  },
];

export const experience: ResumeItem[] = [
  {
    title: 'Vice President',
    org: 'University of Dayton Chess Club',
    dates: 'Dec 2026 – Present',
    bullets: ['Support executive-board planning, student engagement and preparation for the Spring 2027 launch.'],
  },
  {
    title: 'Cashier',
    org: 'Freddy’s Frozen Custard & Steakburgers',
    dates: 'Jul 2023 – Feb 2024',
    bullets: ['Processed customer transactions and coordinated with coworkers to support daily restaurant operations.'],
  },
];

export const skills: { label: string; items: string }[] = [
  { label: 'Software', items: 'Stata, Microsoft Excel, Figma, GitHub, IBM Bob, Gemini, AI-assisted prototyping' },
  {
    label: 'Methods',
    items:
      'Econometric modeling, panel data analysis, fixed-effects regression, statistical inference, sensitivity analysis, regulatory data analysis, research documentation',
  },
  { label: 'Interests', items: 'Banking and financial markets, applied economics, empirical policy analysis, program evaluation' },
  { label: 'Honors', items: 'DECA Ohio state top 10, Personal Financial Literacy (2024)' },
];
