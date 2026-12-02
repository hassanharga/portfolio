const siteUrl = 'https://hassanharga.vercel.app';

export const siteConfig = {
  url: siteUrl,
  name: 'Hassan Mohamed',
  title: 'Senior Full-Stack Engineer',
  positioning: 'Senior full-stack engineer',
  description:
    'Hassan Mohamed is an Egypt-based senior full-stack engineer building with Node.js, NestJS, React, Next.js, and TypeScript.',
  locale: 'en_US',
  language: 'en',
  personId: `${siteUrl}/#person`,
  websiteId: `${siteUrl}/#website`,
} as const;
