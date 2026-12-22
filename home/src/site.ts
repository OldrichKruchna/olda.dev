// The text and links on the main page.
// A field left as null shows up on the page as a marked placeholder.
interface Site {
  title: string;
  positioning: string | null;
  bio: string[] | null;
  email: string | null;
  linkedin: string | null;
  github: string;
  blog: string;
  source: string;
}

export const site: Site = {
  title: 'Olda Kruchna',
  positioning: null,
  bio: null,
  email: null,
  linkedin: null,
  github: 'https://github.com/oldrichkruchna',
  blog: 'https://blog.olda.dev',
  source: 'https://github.com/oldrichkruchna/olda.dev',
};
