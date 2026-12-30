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
  role: l('Systems Engineer & Backend Developer', 'Ingeniera en Sistemas y desarrolladora backend'),
  intro: l(
    'Software engineer with 3+ years of experience building backend services, data-driven applications and tools that automate business processes. I’m interested in applying AI to practical software problems.',
    'Ingeniera de software con más de 3 años de experiencia desarrollando servicios backend, aplicaciones basadas en datos y herramientas para automatizar procesos de negocio. Me interesa aplicar la IA a problemas concretos de software.',
  ),
  experienceLink: l('View experience', 'Ver experiencia'),
  viewProjects: l('Explore projects', 'Explorar proyectos'),
  download: l('Download CV', 'Descargar CV'),
  resume: l('CV', 'Currículum'),
  resumePreview: l('CV preview', 'Vista previa del CV'),
  openPdf: l('Open PDF in a new tab', 'Abrir PDF en una pestaña nueva'),
  experience: l('Professional experience', 'Experiencia profesional'),
  experienceIntro: l('Software engineering experience across backend development, enterprise applications, business automation and data-driven solutions.', 'Experiencia en ingeniería de software con foco en desarrollo backend, aplicaciones empresariales, automatización de procesos de negocio y soluciones basadas en datos.'),
  contributions: l('More contributions', 'Más contribuciones'),
  projects: l('Featured projects', 'Proyectos destacados'),
  selected: l('Selected Academic Work', 'Otros trabajos académicos'),
  problem: l('Problem', 'Problema'),
  approach: l('Approach', 'Enfoque'),
  skills: l('Technical skills', 'Habilidades técnicas'),
  professionalSkills: l('Professional experience, with academic tools listed separately.', 'Experiencia profesional, con las herramientas académicas indicadas por separado.'),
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
  l('I studied Systems Engineering at UNICEN in Argentina. I enjoy understanding how people work, tracing how data moves through a system, and turning what I learn into software that solves a specific problem.', 'Estudié Ingeniería en Sistemas en la UNICEN, Argentina. Disfruto entender cómo trabajan las personas, seguir el recorrido de los datos en un sistema y convertir lo que aprendo en software que resuelve un problema concreto.'),
  l('My academic projects gave me room to explore machine learning and natural language processing through practical examples.', 'Mis proyectos académicos me permitieron explorar el aprendizaje automático y el procesamiento del lenguaje natural con ejemplos prácticos.'),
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
  { title: l('English', 'Inglés'), detail: l('Advanced · Full Professional Proficiency', 'Avanzado · Competencia profesional plena') },
  { title: l('French', 'Francés'), detail: l('Basic', 'Básico') },
];

