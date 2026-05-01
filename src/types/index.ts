export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveLink?: string;
  githubLink?: string;
}

export interface Skill {
  name: string;
  icon?: string;
}
