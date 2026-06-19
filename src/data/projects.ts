export interface Project {
  id: number;
  date: string;
  category: string;
  title: string;
  role: string;
  desc: string;
  skills: string[];
  focus: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    date: 'FEB 2026 - APR 2026',
    category: 'Virtual Company 1 Project',
    title: 'EliLibrary',
    role: 'Developer',
    desc: 'Collaborated with the development team on Laravel, ReactJS, CSS, GitHub, AWS, and Jira. Supported backend structure, content management, deployment, and AWS server handling.',
    skills: ['Laravel', 'ReactJS', 'AWS', 'Jira'],
    focus: 'Backend, deployment, team delivery'
  },
  {
    id: 2,
    date: 'DEC 2025 - JAN 2026',
    category: 'JavaScript Project',
    title: 'Quiz App',
    role: 'Scrum Master & FE Developer',
    desc: 'Led task division and frontend development with HTML, CSS, JavaScript, GitHub, and Vercel. Managed website design, content, deployment, and team coordination.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    focus: 'Project planning, UI build, deployment'
  },
  {
    id: 3,
    date: 'OCT 2025 - NOV 2025',
    category: 'Algorithms Project',
    title: 'Movie Management System',
    role: 'BE & FE Developer',
    desc: 'Built an individual full-stack project using Django, HTML, CSS, JavaScript, and GitHub. Created the design, content structure, and core development workflow.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Django'],
    focus: 'Full-stack development, algorithms'
  }
];