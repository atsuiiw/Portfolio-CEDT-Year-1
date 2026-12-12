export interface Project {
  name: string;
  details: string;
  tech_stack: {
    language: string[];
    frontend: string[] | null;
    backend: string[] | null;
    database: string[] | null;
  };
  link: string;
  preview: string[] | null;
}
