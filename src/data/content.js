/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL CONTENT FILE
 *  Edit this file to update personal info, skills, projects,
 *  achievements and social links. No component changes needed.
 * ─────────────────────────────────────────────────────────────
 */

export const personal = {
  name: 'Sakshi S Kabbakki',
  role: 'Aspiring Software Developer | CSE Student',
  intro:
    "I'm a Computer Science Engineering student passionate about programming, problem-solving and building meaningful technology.",
  email: 'sakshisiddalingappagoudakabbak@gmail.com',
  location: 'Shivamogga, Karnataka, India',
  // Add your real profile URLs here when ready. Keep as null to hide.
  github: null, // e.g. 'https://github.com/your-username'
  linkedin: null, // e.g. 'https://www.linkedin.com/in/your-handle'
};

export const about = {
  paragraphs: [
    "I'm Sakshi S Kabbakki, a third-semester Computer Science Engineering student at PES Institute of Technology and Management, Shivamogga, affiliated to Visvesvaraya Technological University (VTU), currently maintaining a CGPA of 8.8/10.",
    'My interest lies in software development — writing clean, logical code and understanding how things work under the hood. I enjoy strengthening my programming fundamentals, thinking through problems step by step, and turning ideas into working solutions.',
    'I believe great developers are built through consistent practice and continuous learning. Every day, I work on sharpening my logic, exploring new concepts, and building the skills that will let me contribute to real-world software projects.',
  ],
  highlights: [
    { icon: '🎯', label: 'Strong fundamentals' },
    { icon: '🧠', label: 'Logical thinking' },
    { icon: '📈', label: 'Consistent learner' },
    { icon: '💡', label: 'Problem solver' },
  ],
};

export const skills = [
  {
    name: 'C Programming',
    icon: 'C',
    color: '#8ab4f8',
    description: 'Low-level thinking, memory concepts and the foundation of my programming journey.',
  },
  {
    name: 'Java',
    icon: 'J',
    color: '#f89820',
    description: 'Currently deepening Object-Oriented Programming and application structure.',
  },
  {
    name: 'Python',
    icon: 'P',
    color: '#4ade80',
    description: 'Versatile scripting and problem-solving, from logic to automation basics.',
  },
];

export const education = {
  college: 'PES Institute of Technology and Management',
  city: 'Shivamogga, Karnataka',
  degree: 'Bachelor of Engineering — Computer Science and Engineering',
  university: 'Visvesvaraya Technological University (VTU)',
  semester: '3rd Semester',
  cgpa: '8.8 / 10',
  status: 'Pursuing',
  highlights: ['Data Structures & Algorithms', 'Programming Fundamentals', 'Mathematics for Computing'],
};

/**
 * PROJECTS — add yours here.
 * Each object: { name, description, tech: [], github, demo, status }
 * status: 'placeholder' renders a "Coming soon" card; 'completed' renders a full card.
 * Do not mark unfinished projects as completed.
 */
export const projects = [
  {
    id: 'placeholder-1',
    status: 'placeholder',
  },
  {
    id: 'placeholder-2',
    status: 'placeholder',
  },
  {
    id: 'placeholder-3',
    status: 'placeholder',
  },
];

export const learningJourney = [
  {
    title: 'Strengthening Programming Fundamentals',
    description: 'Revisiting core concepts — variables, control flow, functions and memory — to build a rock-solid base.',
    icon: '🧱',
  },
  {
    title: 'Object-Oriented Programming with Java',
    description: 'Learning classes, objects, inheritance, polymorphism and how to design well-structured programs.',
    icon: '☕',
  },
  {
    title: 'Coding & Problem-Solving Practice',
    description: 'Regularly solving problems to sharpen logic, pattern recognition and analytical thinking.',
    icon: '🧩',
  },
  {
    title: 'Building Software Development Skills',
    description: 'Exploring tools, workflows and best practices that turn code into real, usable software.',
    icon: '🚀',
  },
];

/**
 * ACHIEVEMENTS — add real ones here.
 * Each object: { title, description, tag, date }
 */
export const achievements = [];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
