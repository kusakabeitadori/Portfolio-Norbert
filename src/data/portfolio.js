export const portfolio = {
  profile: {
    name: "Norbert Wadja",
    role: "Étudiant en informatique, développeur web et mobile",
    location: "Fort-de-France, Martinique",
    email: "wadjanorbert@gmail.com",
    phone: "+596 696 67 67 02",
    phoneTogo: "+228 90 28 91 17",
    availability: "Recherche un stage en informatique",
    introduction:
      "Étudiant en informatique scientifique à l’Université des Antilles et titulaire d’une licence en informatique de l’IAI-Togo, je conçois et développe des applications web et mobiles, de l’analyse des besoins à la mise en œuvre. Rigoureux, autonome et curieux, je suis motivé à apprendre et à être utile dès le premier jour.",
    photo: "/profile.jpg",
    cv: "/CV_Wadja_Norbert_Stage.pdf",
  },
  skills: [
    { name: "Python", level: 90, order: 1 },
    { name: "JavaScript / Angular", level: 82, order: 2 },
    { name: "Next.js / React", level: 78, order: 3 },
    { name: "Spring Boot / PHP / Express.js", level: 76, order: 4 },
    { name: "MySQL / MariaDB", level: 80, order: 5 },
    { name: "GitHub / UML / Postman", level: 74, order: 6 },
  ],
  experiences: [
    {
      title: "Stage — Projet de gestion de parking",
      organization: "Yas Togo, Lomé",
      period: "2026",
      description:
        "Contribution à la conception et au développement d’une application de gestion de parking, en collaboration avec l’équipe technique.",
    },
    {
      title: "Stage en développement web et mobile",
      organization: "CEEL Technologies, Lomé-Agoè",
      period: "2024 - 2025",
      description:
        "Conception d’un logiciel de signalisation des incidents, mise en place des modules de création, suivi et résolution des tickets, modélisation UML, architecture et tests.",
    },
  ],
  education: [
    {
      institution: "Université des Antilles",
      degree: "Informatique scientifique",
      period: "2026 à aujourd'hui",
      status: "En cours",
      order: 1,
    },
    {
      institution: "IAI-Togo",
      degree: "Licence en informatique",
      period: "2025 à 2026",
      status: "Obtenue",
      order: 2,
    },
    {
      institution: "IAI-Togo",
      degree: "Licence 2",
      period: "2024 à 2025",
      status: "",
      order: 3,
    },
    {
      institution: "Collège Protestant Lométokoin",
      degree: "BAC 2",
      period: "2021 à 2022",
      status: "",
      order: 4,
    },
  ],
  certifications: [
    { name: "Python basic", issuer: "Certification", order: 1 },
    { name: "Python 101 for Data Science", issuer: "IBM", order: 2 },
    { name: "CCNA 1", issuer: "Cisco", order: 3 },
    { name: "CCNA 2", issuer: "Cisco", order: 4 },
  ],
  projects: [
    {
      title: "Sprint Anti-Gaspi",
      summary:
        "Projet présenté à la Fête de la Science Martinique : enquête de terrain, qualification du problème, prototype et défense devant un jury de professionnels.",
      technologies: ["Recherche", "Prototype", "Santé numérique"],
      link: "",
      order: 1,
    },
    {
      title: "Gestion d'une salle de gym",
      summary:
        "Application de gestion développée en Java.",
      technologies: ["Java"],
      link: "",
      order: 2,
    },
    {
      title: "Gestion d'une banque",
      summary: "Application de gestion bancaire avec suivi des opérations.",
      technologies: ["Java", "Programmation"],
      link: "",
      order: 3,
    },
    {
      title: "Application de facturation",
      summary: "Application de facturation réalisée avec Clappia.",
      technologies: ["Clappia", "No-code"],
      link: "",
      order: 4,
    },
    {
      title: "Traduction multilingue",
      summary: "Application de traduction réalisée avec MIT App Inventor.",
      technologies: ["MIT App Inventor", "Mobile"],
      link: "",
      order: 5,
    },
    {
      title: "Blog web",
      summary: "Développement d'un blog web en PHP.",
      technologies: ["PHP", "Web"],
      link: "",
      order: 6,
    },
  ],
};
