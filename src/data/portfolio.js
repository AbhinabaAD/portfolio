// Central data file: edit your details here and the whole site updates.
export const profile = {
  name: 'Abhinaba Dey',
  initials: 'AD',
  title: 'Computer Science Engineering Student | Java Developer | Full-Stack Developer | AI Agent Developer',
  intro:
    "I'm a Computer Science Engineering student passionate about building practical software solutions, exploring backend technologies and solving problems through code.",
  email: 'abhinabadey20@gmail.com',
  github: 'https://github.com/AbhinabaAD',
  linkedin: 'https://www.linkedin.com/in/abhinaba-dey-a1b786330',
  resume: '/resume.pdf', // put your file at public/resume.pdf
}

export const navLinks = [
  ['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Education', '#education'], ['Certifications', '#certifications'], ['Contact', '#contact'],
]

export const about = [
  "I'm a Computer Science Engineering student interested in software development, backend engineering and building useful applications. I enjoy exploring new technologies, developing projects and strengthening my problem-solving skills.",
  'My current technical focus is Java, Data Structures and Algorithms, Spring Boot, AI Agents and full-stack development.',
]
export const focus = ['Java', 'Data Structures and Algorithms', 'Spring Boot', 'AI Agents', 'Full-stack development']

export const skills = {
  'Programming languages': ['Java', 'C', 'Python', 'JavaScript'],
  Frontend: ['HTML', 'CSS', 'React'],
  Backend: ['Java', 'Spring Boot'],
  Database: ['MySQL'],
  'Tools and platforms': ['Git', 'GitHub', 'Linux', 'VS Code', 'Postman'],
}

// icon: Building2 | ShieldAlert | Gamepad2 (see Projects.jsx)
export const projects = [
  {
    title: 'StayEase: Hotel Booking System',
    icon: 'Building2',
    repo: 'https://github.com/AbhinabaAD/StayEase-DBMS.git',
    description: 'A multi-hotel booking management system developed as a DBMS project.',
    tech: ['Java', 'Spring Boot', 'MySQL'],
    status: 'Developed as an academic project',
    features: [
      'Multi-hotel management', 'Hotel branches and room management', 'Customer and booking management',
      'Room allocations', 'Payment management', 'Employee and service management', 'Review management',
      'Database normalization and integrity constraints',
    ],
  },
  {
    title: 'Phishing Detection System',
    icon: 'ShieldAlert',
    repo: 'https://github.com/AbhinabaAD/PhishingDetectionSystem.git',
    description: 'A machine-learning-based phishing URL detection prototype that classifies URLs as safe or potentially malicious.',
    tech: ['Python', 'Machine Learning', 'NLTK', 'Scikit-learn'],
    status: 'Working prototype',
    features: ['URL classification', 'Machine-learning-based prediction', 'Detection of potentially malicious URLs'],
  },
  {
    title: 'Java Story-Based Game',
    icon: 'Gamepad2',
    repo: 'https://github.com/AbhinabaAD/Java_Game.git',
    description: 'A story-based 2D game developed using Core Java.',
    tech: ['Core Java'],
    status: 'Still under development',
    features: ['Player movement', 'Collision detection', 'Game rendering', 'Story-based gameplay'],
  },
]



export const education = [
  {
    degree: 'Bachelor of Engineering (B.E.)',
    branch: 'Computer Science and Engineering',
    institution: 'SJB Institute of Technology',
    location: 'Bengaluru, India',
    graduation: 'Expected graduation: 2028',
    cgpa: 'Current CGPA: 9.3',
  },
  {
    degree: 'Class XII (Higher Secondary)',
    branch: 'Science',
    board: 'ISC',
    institution: 'Acme Academy',
    location: 'Kalna, West Bengal, India',
    graduation: 'Completed: 2024',
    cgpa: 'Percentage: 89%',
  },
  {
    degree: 'Class X (Secondary)',
    board: 'ICSE',
    institution: 'Acme Academy',
    location: 'Kalna, West Bengal, India',
    graduation: 'Completed: 2022',
    cgpa: 'Percentage: 95%',
  },
]



// Add more certifications here later: { name, issuer, link }
export const certifications = [{ name: 'Postman Student Expert', issuer: 'Postman', link: '' }]

export const learning = [
  'Data Structures and Algorithms', 'Advanced Java', 'Spring Boot', 'Backend Development',
  'Full-Stack Development', 'Cloud Technologies', 'AI Agents',
]
