// All portfolio content lives here. Source of truth: Krunal's resume.

export const profile = {
  name: 'Krunal Kaware',
  initials: 'KK',
  role: 'Full Stack Developer',
  typingRoles: [
    'Full Stack Developer',
    'Python and Flask Developer',
    'React.js Developer',
    'Payment API Integrator',
  ],
  summary:
    'I build Flask and PostgreSQL backends, integrate payment APIs and create responsive React interfaces. Most recently, I worked on a production fintech platform as a Full Stack Developer Intern at Tech in a Box.',
  location: 'Chandrapur, Maharashtra',
  email: 'krunalkaware@gmail.com',
  // Import an image from ../assets/images and assign it here to replace the placeholder.
  photo: null,
  resume: { href: './Krunal-Kaware-Resume.pdf', fileName: 'Krunal-Kaware-Resume.pdf' },
}

export const socials = {
  github: 'https://github.com/Krunalkaware',
  // The resume PDF also links your name to https://linkedin.com/in/krunal-kaware-3b71a42b1
  // Keep whichever one opens your real profile.
  linkedin: 'https://www.linkedin.com/in/krunalkaware',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Activities' },
  { id: 'contact', label: 'Contact' },
]

// Powers the interactive diagram in the hero. Provider names come from the internship.
export const paymentFlow = {
  providers: ['BBPS', 'AEPS', 'DMT', 'Digital Gold', 'Cashfree', 'Finkeda', 'VimoPay'],
  steps: [
    { icon: 'dashboard', title: 'Admin dashboard', detail: 'HTML, CSS, JavaScript, Jinja2' },
    { icon: 'server', title: 'Backend module', detail: 'Python and Flask' },
    { icon: 'plug', title: 'Payment API', detail: 'Secure authentication' },
    { icon: 'database', title: 'Records stored', detail: 'PostgreSQL' },
  ],
}

export const about = {
  paragraphs: [
    'I am a full stack developer from Chandrapur, Maharashtra. I studied for a Bachelor of Computer Application at GH Raisoni College of Art, Commerce and Science in Nagpur from 2023 to 2026, with coursework in DBMS, Data Structures and OOP.',
    'During my remote internship at Tech in a Box, I developed backend modules for a production fintech platform, integrated third-party payment APIs and built the admin screens used for reports, commissions and transaction monitoring.',
    'I also build my own web applications with React.js, including a blog app and a MERN grocery store.',
  ],
  goal: 'To grow as a full stack developer, building reliable backends and clear, responsive interfaces for real products.',
  facts: [
    { icon: 'map', label: 'Based in', value: 'Chandrapur, Maharashtra' },
    { icon: 'education', label: 'Education', value: 'BCA, 2023 to 2026' },
    { icon: 'work', label: 'Internship', value: 'Full Stack Developer, Tech in a Box' },
  ],
  interests: [
    { icon: 'server', title: 'Backend development', text: 'Flask, Express and REST APIs backed by relational and document databases.' },
    { icon: 'card', title: 'Payment integrations', text: 'Connecting third-party payment services with secure authentication.' },
    { icon: 'layout', title: 'Responsive interfaces', text: 'React and Tailwind CSS layouts that work across screen sizes.' },
  ],
}

export const skillGroups = [
  { title: 'Programming languages', icon: 'code', skills: ['Python', 'JavaScript', 'C++', 'SQL', 'HTML', 'CSS'] },
  { title: 'Frontend development', icon: 'layout', skills: ['React.js', 'Tailwind CSS', 'Responsive Web Development', 'Jinja2'] },
  { title: 'Backend development', icon: 'server', skills: ['Flask', 'Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Payment Gateway Integration'] },
  { title: 'Databases', icon: 'database', skills: ['PostgreSQL', 'MongoDB', 'Database Management'] },
  { title: 'Tools and technologies', icon: 'tool', skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'pgAdmin', 'Vercel', 'API Testing'] },
]

export const experience = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Tech in a Box',
    location: 'Remote',
    duration: 'Feb 2026 to Jun 2026',
    points: [
      'Developed backend modules in Python, Flask, Jinja2 and PostgreSQL for a production fintech platform serving multiple payment services.',
      'Integrated third-party payment APIs, including BBPS, AEPS, DMT, Digital Gold, Cashfree, Finkeda and VimoPay, with secure authentication and transaction processing.',
      'Designed and managed PostgreSQL databases (pgAdmin) that dynamically store user credentials, merchant details, API responses, transactions and payment records.',
      'Built responsive admin dashboards and management modules for reports, commissions, providers and transaction monitoring.',
      'Resolved backend, database and API integration issues by debugging production code and validating REST APIs in Postman.',
    ],
    technologies: ['Python', 'Flask', 'Jinja2', 'PostgreSQL', 'pgAdmin', 'JavaScript', 'HTML', 'CSS', 'REST APIs', 'Postman'],
  },
]

export const projects = [
  {
    title: 'Green-Cart',
    kind: 'MERN grocery store',
    date: 'May 2025',
    preview: 'store',
    description: 'An e-commerce website where shoppers browse grocery products and place orders, with a seller panel for adding stock.',
    features: [
      'Storefront for viewing products and placing orders',
      'Seller or admin panel with a form for uploading groceries',
      'Express and Node.js backend with MongoDB for products and user details',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
    live: 'https://g-cart-completet.vercel.app/',
    repo: null,
  },
  {
    title: 'Blog-App',
    kind: 'React blogging application',
    date: 'Jul 2025',
    preview: 'editor',
    description: 'A modern, responsive blog application built with React.js and Vite, with rich-text writing and animated interface elements.',
    features: [
      'Dynamic routing with React Router DOM',
      'Rich-text editing powered by Quill',
      'Animated UI components and a clean, performance-minded codebase',
    ],
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'React Router DOM', 'Quill', 'Moment.js', 'ESLint'],
    live: 'https://project-blog-two-nu.vercel.app/',
    repo: null,
  },
]

export const education = [
  {
    qualification: 'Bachelor of Computer Application',
    institution: 'GH Raisoni College of Art, Commerce and Science',
    location: 'Nagpur, Maharashtra',
    duration: 'Aug 2023 to Aug 2026',
    score: null, // Not listed on the resume
    coursework: ['Database Management Systems', 'Data Structures', 'Object-Oriented Programming'],
  },
]

// The resume lists no certifications. Add objects like
// { title: '', issuer: '', date: '', link: '' } and the section appears.
export const certifications = []

export const activities = [
  {
    title: 'Rotaract Club',
    role: 'Member',
    organisation: 'GH Raisoni College of Art, Commerce and Science',
    date: 'Summer 2024',
    points: [
      'Took an active part in tree plantation drives, contributing to environmental sustainability and community welfare.',
      'Promoted environmental conservation through hands-on initiatives.',
    ],
  },
]
