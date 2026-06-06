// This file defines TypeScript interfaces for the project data used in the portfolio website. The ProjectTeaser interface represents a simplified version of a project, containing only the essential information needed for displaying project teasers on the homepage and projects listing page. It includes fields for the project's ID, title, description, image URL, and image alt text. The ProjectArticle interface extends ProjectTeaser to include additional details for the project case study page. It includes fields for the client, year, caption, live URL, repository URL, overview, challenge, solution, and a more comprehensive list of technologies used in the project.
export interface ProjectTeaser {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}
// This interface extends ProjectTeaser to include additional details for the project case study page. It includes fields for the client, year, caption, live URL, repository URL, overview, challenge, solution, and a more comprehensive list of technologies used in the project.
export interface ProjectArticle extends ProjectTeaser {
  client: string;
  year: string;
  caption: string;
  LiveUrl: string;
  RepoUrl: string; 
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
}