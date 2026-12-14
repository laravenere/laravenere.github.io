import { Credential, Profile, localize as l } from './models';

export const profile: Profile = {
  email: 'laravenere2000@gmail.com',
  portrait: {
    src: 'assets/profile/lara-venere.jpg',
    alt: l('Lara Venere outside the Faculty of Exact Sciences', 'Lara Venere frente a la Facultad de Ciencias Exactas'),
    width: 840,
    height: 829,
  },
  cv: {
    href: 'assets/cv/lara-venere-cv.pdf',
    label: l('Download CV', 'Descargar CV'),
    download: true,
  },
  github: 'https://github.com/laravenere',
  linkedin: 'https://www.linkedin.com/in/lara-venere/',
};

export const navigation = [
  { id: 'home', label: l('Home', 'Inicio') },
  { id: 'experience', label: l('Experience', 'Experiencia') },
  { id: 'projects', label: l('Projects', 'Proyectos') },
  { id: 'education', label: l('Education', 'Formación') },
  { id: 'about', label: l('About', 'Sobre mí') },
  { id: 'contact', label: l('Contact', 'Contacto') },
];

export const copy = {
  skip: l('Skip to content', 'Saltar al contenido'),
  navigation: l('Main navigation', 'Navegación principal'),
  language: l('Site language', 'Idioma del sitio'),
  backHome: l('Back to home', 'Volver a inicio'),
  backendRole: l('Backend Developer', 'Desarrolladora backend'),
  shortRole: l('Systems Engineer', 'Ingeniera en Sistemas'),
  remoteAvailability: l('Open to international remote work', 'Disponible para trabajo remoto internacional'),
  role: l('Systems Engineer & Software Developer', 'Ingeniera en Sistemas y desarrolladora de software'),
  intro: l('I build software that turns complex business requirements into reliable, practical applications. My work spans backend development, healthcare systems, insurance technology and AI-assisted engineering.', 'Desarrollo software que convierte requisitos de negocio complejos en aplicaciones confiables y prácticas. Mi experiencia abarca desarrollo backend, sistemas de salud, tecnología para seguros e ingeniería asistida por IA.'),
  years: l('3+ years of professional experience', 'Más de 3 años de experiencia profesional'),
  experienceLink: l('View experience', 'Ver experiencia'),
  viewProjects: l('Explore projects', 'Explorar proyectos'),
  download: l('Download CV', 'Descargar CV'),
  resume: l('CV', 'Currículum'),
  resumePreview: l('CV preview', 'Vista previa del CV'),
  openPdf: l('Open PDF in a new tab', 'Abrir PDF en una pestaña nueva'),
  experience: l('Professional experience', 'Experiencia profesional'),
  experienceIntro: l('Software engineering experience across backend development, enterprise applications, business automation and data-driven solutions.', 'Experiencia en ingeniería de software con foco en desarrollo backend, aplicaciones empresariales, automatización de procesos de negocio y soluciones basadas en datos.'),
  contributions: l('Responsibilities and contributions', 'Responsabilidades y contribuciones'),
  projects: l('Featured projects', 'Proyectos destacados'),
  selected: l('Selected Academic Work', 'Otros trabajos académicos'),
  problem: l('Problem', 'Problema'),
  approach: l('Approach', 'Enfoque'),
  skills: l('Technical skills', 'Habilidades técnicas'),
  academicSkills: l('Academic experience', 'Experiencia académica'),
  education: l('Education', 'Formación académica'),
  faculty: l('Faculty of Exact Sciences · Tandil, Argentina', 'Facultad de Ciencias Exactas · Tandil, Argentina'),
  foundations: l('Software engineering, algorithms and data structures, computer science, operating systems, computer architecture, databases, compiler design, artificial intelligence and mathematical reasoning.', 'Ingeniería de software, algoritmos y estructuras de datos, ciencias de la computación, sistemas operativos, arquitectura de computadoras, bases de datos, diseño de compiladores, inteligencia artificial y razonamiento matemático.'),
  training: l('Additional training', 'Formación complementaria'),
  languages: l('Languages', 'Idiomas'),
  about: l('About me', 'Sobre mí'),
  contact: l('Get in touch', 'Contacto'),
  contactIntro: l('Based in Argentina.', 'Desde Argentina.'),
  copyEmail: l('Copy email', 'Copiar correo'),
  copied: l('Email copied', 'Correo copiado'),
  copyFailed: l('Could not copy email', 'No se pudo copiar el correo'),
};

export const about = [
  l('I’m a Systems Engineer from UNICEN in Argentina, with over three years of software development experience. I started in healthcare technology, building and maintaining the Java and Spring Boot backend of a hospital management system.', 'Soy ingeniera en Sistemas de la UNICEN, Argentina, con más de tres años de experiencia en desarrollo de software. Empecé en tecnología para salud, desarrollando y manteniendo el backend de un sistema de gestión hospitalaria con Java y Spring Boot.'),
  l('I now develop software for the health insurance industry. My work combines requirements analysis, application development, complex calculations, data integration and AI-assisted engineering.', 'Actualmente desarrollo software para el sector de seguros de salud. Mi trabajo combina análisis de requisitos, desarrollo de aplicaciones, cálculos complejos, integración de datos e ingeniería asistida por IA.'),
  l('I enjoy working with data and figuring out how a process works before designing software to improve it. My academic work and personal projects also let me explore computer science and AI through practical problems.', 'Disfruto trabajar con datos y entender cómo funciona un proceso antes de diseñar software para mejorarlo. Mis trabajos académicos y proyectos personales también me permiten explorar las ciencias de la computación y la IA a partir de problemas concretos.'),
];

export const degrees: readonly Credential[] = [
  { title: l('Systems Engineering', 'Ingeniería en Sistemas'), originalTitle: 'Ingeniería en Sistemas', detail: l('Completed degree', 'Título obtenido') },
  { title: l('University Programming Analyst', 'Analista Programadora Universitaria'), originalTitle: 'Analista Programadora Universitaria', detail: l('Completed degree', 'Título obtenido') },
];

export const training: readonly Credential[] = [
  { title: l('Programming Bootcamp', 'Bootcamp de programación'), detail: l('Final project and certificate', 'Proyecto final y certificado') },
  { title: l('Java Programming Workshop', 'Taller de Programación Java'), detail: l('Academic training', 'Formación académica') },
  { title: l('Neuroscience applied to AI and machine learning', 'Neurociencia aplicada a la IA y al aprendizaje automático'), detail: l('Academic training', 'Formación académica') },
];

export const languages: readonly Credential[] = [
  { title: l('Spanish', 'Español'), detail: l('Native', 'Nativo') },
  { title: l('English', 'Inglés'), detail: l('Advanced · Fluent professional communication, eight years of formal study and experience with international teams.', 'Avanzado · Comunicación profesional fluida, ocho años de estudio formal y experiencia con equipos internacionales.') },
  { title: l('French', 'Francés'), detail: l('Basic · Completed first-year studies with a certificate.', 'Básico · Primer año de estudios completo con certificado.') },
];

