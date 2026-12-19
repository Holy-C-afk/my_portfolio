export type Project = {
  title: string;
  tagline?: string;
  description: string;
  highlights?: string[];
  tags: string[];
  github?: string;
};

export const featuredProjects: Project[] = [
  {
    title: 'AgentPM',
    tagline: 'Gestion de projet assistée par un agent IA',
    description:
      "Outil de gestion de projet (projets, sprints, tâches) doté d'un agent IA qui découpe les besoins en tâches, estime la charge, recherche dans l'historique et génère des rapports.",
    highlights: [
      'Agent orchestrateur avec outils Decompose, Estimate, Search et Report',
      'Recherche sémantique par embeddings Voyage AI stockés dans PostgreSQL / pgvector',
      'Architecture Clean + CQRS (MediatR), temps réel avec SignalR, authentification Azure AD',
    ],
    tags: ['ASP.NET Core', 'C#', 'React', 'PostgreSQL', 'pgvector', 'LLM', 'Tailwind'],
    github: 'https://github.com/Holy-C-afk/AssistantGestionProjetAgentic',
  },
  {
    title: 'Leoni AI · Contrôle des aiguilles',
    tagline: 'Vision par ordinateur pour poste de contrôle industriel',
    description:
      "Poste de contrôle qualité : lecture de la référence du connecteur, photo par caméra IDS, détection de chaque aiguille par IA, calcul de l'angle et verdict OK / NOK archivé.",
    highlights: [
      'Modèle YOLOv8-pose (2 points par aiguille) entraîné sur un jeu annoté avec Roboflow',
      'Export ONNX exécuté par OpenCV sur un poste Windows 32 bits hors ligne',
      'Interface opérateur PyQt5 : scan douchette, contrôle par faisceau, journal et export Excel',
    ],
    tags: ['Python', 'YOLOv8', 'OpenCV', 'ONNX', 'PyQt5', 'Roboflow'],
    github: 'https://github.com/Holy-C-afk/LeoniAI-32-Bits',
  },
  {
    title: 'MADAEF · Réservation étudiante',
    tagline: 'Backend de réservation de logements étudiants (projet Mpr)',
    description:
      "Plateforme de réservation pour étudiants réalisée chez Alexsys Solutions pour MADAEF. J'ai développé le backend au sein d'une équipe de quatre développeurs.",
    highlights: [
      'Conception et création de la base de données',
      'Développement de plusieurs modules métier du backend',
      'Travail en équipe de quatre, du modèle de données à la livraison',
    ],
    tags: ['Backend', 'API REST', 'Base de données', "Travail d'équipe"],
  },
];

export const otherProjects: Project[] = [
  {
    title: 'BookCatalog',
    description: 'Gestion de catalogue de livres avec recherche avancée.',
    tags: ['PHP', 'MySQL', 'JavaScript'],
    github: 'https://github.com/Holy-C-afk/BookCatalog',
  },
  {
    title: 'EcommerceDjango',
    description: 'Plateforme e-commerce : produits, panier et paiement.',
    tags: ['Python', 'Django', 'SQLite'],
    github: 'https://github.com/Holy-C-afk/EcommerceDjango',
  },
  {
    title: 'DiabeteBR',
    description: 'Application mobile de suivi du diabète avec conseils personnalisés.',
    tags: ['Java', 'Android', 'SQLite'],
    github: 'https://github.com/Holy-C-afk/DiabeteBR',
  },
  {
    title: 'OrganisationCharite',
    description: 'Coordination des actions caritatives et suivi des dons.',
    tags: ['PHP', 'MySQL', 'JavaScript'],
    github: 'https://github.com/Holy-C-afk/OrganisationCharite',
  },
  {
    title: 'CarRentalSystem',
    description: 'Location de voitures avec réservation et suivi des véhicules.',
    tags: ['Java', 'Swing', 'MySQL'],
    github: 'https://github.com/Holy-C-afk/CarRentalSystem',
  },
  {
    title: 'ReservationHotel',
    description: 'Réservation d’hôtel : chambres, clients et paiements.',
    tags: ['Python', 'Tkinter', 'SQLite'],
    github: 'https://github.com/Holy-C-afk/ReservationHotel',
  },
  {
    title: 'QR-CodeGen',
    description: 'Générateur de QR codes personnalisables, génération par lot et scan.',
    tags: ['JavaScript', 'Tailwind CSS'],
    github: 'https://github.com/Holy-C-afk/QR-CodeGen',
  },
  {
    title: 'E-Commerce-Web',
    description: 'Site e-commerce Django avec authentification, panier et thème clair/sombre.',
    tags: ['Django', 'Bootstrap', 'Stripe'],
    github: 'https://github.com/Holy-C-afk/E-Commerce-Web',
  },
];

export const skills = [
  { title: 'IA & Data', items: ['LLM / agents IA', 'YOLOv8', 'OpenCV', 'Machine Learning', 'Pandas', 'Jupyter'] },
  { title: 'Backend', items: ['ASP.NET Core', 'Python / Django', 'Java', 'Node.js / Express', 'PHP', 'SQL / PostgreSQL', 'MongoDB'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML / CSS'] },
  { title: 'Mobile', items: ['Flutter / Dart', 'Android / Java'] },
  { title: 'Cloud & DevOps', items: ['Docker', 'Kubernetes', 'AWS', 'Azure'] },
  { title: 'Systèmes', items: ['Linux', 'Windows Server', 'Virtualisation', 'Réseaux', 'Sécurité'] },
];

export const experiences = [
  {
    company: 'Leoni',
    role: 'Ingénieur IA · Vision par ordinateur',
    period: 'Déc. 2026 – Aujourd’hui',
    points: [
      'Poste de contrôle qualité des aiguilles de connecteurs par caméra IDS et IA',
      'Modèle YOLOv8-pose entraîné sur des images annotées avec Roboflow, angle calculé pour chaque aiguille',
      'Déploiement hors ligne sur Windows 32 bits (ONNX + OpenCV) avec interface opérateur PyQt5',
    ],
  },
  {
    company: 'Alexsys Solutions',
    role: 'Développeur Full Stack & IA',
    period: 'Févr. 2026 – Août 2026',
    points: [
      'Conception et développement d’AgentPM, outil de gestion de projet piloté par un agent IA (ASP.NET Core, React, LLM)',
      'Développement du backend de réservation étudiante pour MADAEF',
      'Architecture Clean + CQRS, PostgreSQL / pgvector et authentification Azure AD',
    ],
  },
  {
    company: 'Marjane Mall',
    place: 'Casablanca',
    role: 'Développeur Backend',
    period: 'Juil. 2025 – Sept. 2025',
    points: [
      "Conception de services web et d'architectures backend évolutives",
      "Deux jobs backend de synchronisation entre l'ERP Odoo et les systèmes internes",
      "Journalisation et suivi des erreurs pour fiabiliser les échanges de données avec Odoo",
    ],
  },
  {
    company: 'NTLogistique',
    place: 'Casablanca',
    role: 'Stage en logistique',
    period: 'Juil. 2024 – Août 2024',
    points: [
      'Compétences pratiques dans le domaine de la logistique',
      "Participation aux réunions d'équipe et compréhension des processus internes",
      'Implication directe dans les opérations quotidiennes',
    ],
  },
  {
    company: 'Préfecture Bernoussi',
    place: 'Casablanca',
    role: 'Développeur Web',
    period: 'Juil. 2023 – Sept. 2023',
    points: [
      'Application web PHP / MySQL de gestion des requêtes',
      'Pratique du développement web et des bases de données',
      'Maintenance du parc informatique',
    ],
  },
];

export const education = [
  {
    school: "École Marocaine des Sciences de l'Ingénieur (EMSI)",
    degree: 'Cycle ingénieur en MIAGE',
    period: '2021 – 2026',
    detail: "Méthodes Informatiques Appliquées à la Gestion des Entreprises : développement logiciel, gestion de projet et systèmes d'information.",
  },
  {
    school: 'Faculté des Sciences Juridiques, Économiques et Sociales (FSJES)',
    degree: 'Licence en Gestion, avec mention',
    period: '2021 – 2024',
    detail: 'Gestion d’entreprise, comptabilité, finance et marketing : une double compétence gestion et informatique.',
  },
];

export const certifications = [
  { title: 'Introduction to Cloud Computing', school: 'IBM' },
  { title: 'Containers with Docker, Kubernetes & OpenShift', school: 'IBM' },
  { title: 'Delivering Quality Work with Agility', school: 'IBM' },
  { title: 'Virtual Networks in Azure', school: 'Whizlabs' },
  { title: 'React Basics', school: 'Meta' },
  { title: 'Interactivity with JavaScript', school: 'University of Michigan' },
  { title: 'Building Web Applications in PHP', school: 'University of Michigan' },
  { title: 'HTML, CSS, and JavaScript for Web Developers', school: 'Johns Hopkins University' },
  { title: 'Introduction to Java and OOP', school: 'University of Pennsylvania' },
  { title: 'Programmation orientée objet (C++)', school: 'EPFL' },
  { title: 'The Arduino Platform and C Programming', school: 'UC Irvine' },
  { title: 'Linux System Administration', school: 'Linux Foundation' },
  { title: 'Windows Server Administration', school: 'Microsoft' },
  { title: 'Network Security Fundamentals', school: 'Cisco' },
];
