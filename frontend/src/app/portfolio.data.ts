/** All the site's content lives here: edit this file to update the portfolio. */

export const PROFILE = {
  name: 'Shivansh Tiwari',
  email: 'shivanshtiwaribbk06@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/shivansh-tiwari-32791a324/',
  resume: 'shivansh-tiwari-resume.pdf',
  location: 'Uttar Pradesh, India',
};

export interface Project {
  art: 'roles' | 'day' | 'search';
  name: string;
  kind: string;
  summary: string;
  points: string[];
  listTitle: string;
  list: string[];
  stack: string[];
}

export const PROJECTS: Project[] = [
  {
    art: 'roles',
    name: 'UP Police Gym Verification',
    kind: 'Government fitness verification platform',
    summary:
      'A platform for registering gyms, verifying trainers and approving fitness records across several levels of administration. I worked on it as a backend developer.',
    points: [
      'Designed REST APIs for every role-based panel',
      'Built authentication, authorization and role-based access control',
      'Kept the code modular and testable with Clean Architecture',
    ],
    listTitle: 'Panels served',
    list: ['Principal Secretary', 'Commissioner', 'Police station', 'Gym', 'Trainer'],
    stack: ['ASP.NET Core', 'Minimal APIs', 'Clean Architecture'],
  },
  {
    art: 'day',
    name: 'MyPIN',
    kind: 'Employee activity tracking for desktop',
    summary:
      'A cross-platform desktop app that records the working day and shows managers how time is spent, by person and by project.',
    points: [
      'Built the desktop client with .NET MAUI and XAML',
      'Built reporting APIs behind the real-time dashboards',
      'Made sync between the client and backend services reliable',
    ],
    listTitle: 'What it tracks',
    list: ['Login and logout', 'Breaks', 'Project assignments', 'Productive hours', 'Non-productive hours'],
    stack: ['.NET MAUI', 'XAML', 'ASP.NET Core'],
  },
  {
    art: 'search',
    name: 'VidhanSabha',
    kind: 'Digital voter record management',
    summary:
      'A system that replaces register-based voter records with searchable digital ones. I worked on it as a backend developer.',
    points: [
      'Developed APIs for voter registration and record maintenance',
      'Designed database access for large volumes of records',
      'Secured each administrative panel with role-based access',
    ],
    listTitle: 'Modules',
    list: ['Voter registration', 'Voter search', 'Record updates', 'Constituency data', 'Bulk operations'],
    stack: ['ASP.NET Core', 'REST APIs', 'Monolithic architecture'],
  },
];

export const JOBS = [
  {
    from: 'Nov 2026',
    to: 'Present',
    company: 'One Degree Cloud Solutions',
    role: 'Full stack developer',
    text: 'Full stack web application development with .NET and Angular.',
  },
  {
    from: 'Feb 2026',
    to: 'Nov 2026',
    company: 'Macreel Infosoft Pvt. Ltd., Noida',
    role: 'Full stack developer',
    text: 'Enterprise web and cross-platform applications with .NET MVC, ASP.NET Core and .NET MAUI. REST APIs over SQL Server with Entity Framework, and Angular front ends.',
  },
  {
    from: 'Jun 2025',
    to: 'Feb 2026',
    company: 'Techpile Technology Pvt. Ltd., Lucknow',
    role: 'Volunteer trainee, full stack development',
    text: 'Web application development with .NET MVC and C#, including performance tuning and troubleshooting.',
  },
];

export const EDUCATION = {
  year: '2025',
  title: 'Diploma in Computer Science and Engineering',
  place: 'MMIT Sant Kabir Nagar, Uttar Pradesh',
};

export const SKILLS = [
  { group: 'Backend', items: ['ASP.NET Core', '.NET MVC', 'C#', 'Minimal APIs', 'REST APIs', 'JWT authentication'] },
  { group: 'Frontend', items: ['Angular', 'JavaScript', 'HTML5 and CSS3', 'Bootstrap', 'jQuery and AJAX', '.NET MAUI'] },
  { group: 'Data', items: ['SQL Server', 'Entity Framework Core', 'ADO.NET', 'MySQL', 'SQLite'] },
  { group: 'Practice', items: ['Clean Architecture', 'SOLID principles', 'Design patterns', 'Git and GitHub', 'AI-assisted development'] },
];

export const BUILDS = ['web applications', 'secure REST APIs', 'desktop apps'];

export const MARQUEE = ['ASP.NET Core', 'Angular', 'C#', 'SQL Server', 'Entity Framework', '.NET MAUI', 'REST APIs', 'Clean Architecture'];
