export interface Project {
  title: string;
  /** The problem it solves, what you built, and what changed. */
  description: string;
  /** Path to a screenshot in /public, e.g. "/projects/my-app.png". */
  image: string;
  imageAlt: string;
  tags: string[];
  liveLink?: string;
  githubLink?: string;
}
