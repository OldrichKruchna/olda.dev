// The text and links on the main page.
// Email is optional: while it is null, the page leaves that row out.
interface Site {
  title: string;
  positioning: string;
  bio: string[];
  email: string | null;
  linkedin: string;
  github: string;
  blog: string;
  source: string;
}

export const site: Site = {
  title: 'Olda Kruchna',
  positioning: 'Senior Staff Engineer and squad lead at SecurityScorecard.',
  bio: [
    'I have been at SecurityScorecard since 2019. I started there as a fullstack developer, went on to lead the Growth team as its tech lead, and now lead a squad.',
    'Along the way I helped launch a self-monitoring plan for smaller businesses, built real-time analytics on ClickHouse and PostgreSQL, and most recently introduced AI agents that let security colleagues who don’t write code serve customers better. Before that I built web applications for car makers, the checkout of a car rental company and a voting game for the Czech presidential election.',
  ],
  email: 'hi@olda.dev',
  linkedin: 'https://www.linkedin.com/in/olda-kruch%C5%88a-930a54b5/',
  github: 'https://github.com/oldrichkruchna',
  blog: 'https://blog.olda.dev',
  source: 'https://github.com/oldrichkruchna/olda.dev',
};
