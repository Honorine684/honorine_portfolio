// Source unique des projets : textes FR/EN, technos, liens et images au même endroit.
// Pour ajouter une capture : déposer le fichier dans public/projects/ et renseigner `image`.
// Si `image` vaut null, la carte affiche un visuel de remplacement propre.
// Pour une capture de téléphone (format vertical), ajouter imageType: 'mobile'.

export const CV_URL = '/Honorine_GABIAM_CV_Flutter.pdf';

// --- APPLICATION PUBLIÉE (mise en avant) ---
export const FEATURED_PROJECT = {
  title: 'Impact Business Mobile',
  year: '2026',
  image: '/projects/impact-business-mobile.jpeg',
  tags: ['Flutter', 'Dart', 'Riverpod', 'Dio', 'Push'],
  appStore: 'https://apps.apple.com/bj/app/impact-business/id6804659329?l=fr-FR',
  playStore: 'https://play.google.com/store/apps/details?id=com.impactbusiness.impact_business_mobile',
  fr: {
    category: 'Application mobile',
    desc: "Application de publication et de lecture d'articles et de magazines, disponible sur l'App Store et Google Play.",
    features: [
      "Riverpod pour la gestion d'état et l'injection de dépendances",
      'API REST avec Dio et jeton stocké de façon sécurisée',
      'Notifications push',
      'Thème clair et sombre, taille du texte réglable',
    ],
  },
  en: {
    category: 'Mobile app',
    desc: 'Article and magazine publishing and reading app, available on the App Store and Google Play.',
    features: [
      'Riverpod for state management and dependency injection',
      'REST API with Dio and securely stored token',
      'Push notifications',
      'Light and dark theme, adjustable text size',
    ],
  },
};

// --- PROJETS PRINCIPAUX (dans l'ordre d'affichage) ---
export const PROJECTS = [
  {
    title: 'Impact Business Web',
    image: '/projects/impact-business-web.png',
    tags: ['Laravel', 'Next.js'],
    link: 'https://mag-impactbusiness.com/',
    fr: { category: 'Plateforme web', desc: "Version web d'Impact Business : publication et lecture d'articles et de magazines en ligne." },
    en: { category: 'Web platform', desc: 'Web version of Impact Business: online publishing and reading of articles and magazines.' },
  },
  {
    title: 'VibenGo',
    image: '/projects/vibengo.png',
    tags: ['NestJS', 'Next.js', 'Dodo Payments'],
    link: 'https://vibeango.com/',
    fr: { category: 'SaaS', desc: 'SaaS de QA automatisée. Cofondatrice technique : paiement Dodo Payments, 70+ utilisateurs et 490+ scans en 3 mois.' },
    en: { category: 'SaaS', desc: 'Automated QA SaaS. Technical co-founder: Dodo Payments billing, 70+ users and 490+ scans in 3 months.' },
  },
  {
    title: 'Gestion Patop',
    image: '/projects/gestion-patop.jpeg',
    imageType: 'mobile', // capture verticale affichée dans un cadre de téléphone
    tags: ['Laravel', 'Inertia', 'Vue.js', 'PWA'],
    link: 'https://gestionpatop.com/',
    fr: { category: 'PWA', desc: "PWA de gestion de transferts d'argent. Fonctionne hors connexion et se synchronise au retour du réseau." },
    en: { category: 'PWA', desc: 'Money transfer management PWA. Works offline and syncs when the network comes back.' },
  },
  {
    title: 'Sunalaa',
    image: '/projects/sunalaa.jpeg',
    imageType: 'mobile',
    tags: ['Next.js 14', 'NestJS', 'Docker'],
    link: 'https://sunalaa.com',
    offline: true, // site hors ligne : on affiche une mention au lieu du lien (repasser à false quand il revient)
    fr: { category: 'Plateforme web', desc: 'Plateforme communautaire de fidélité bilingue FR/EN : parrainage, missions et back-office complet.' },
    en: { category: 'Web platform', desc: 'Bilingual FR/EN community loyalty platform: referrals, missions and a full back office.' },
  },
  {
    title: 'laculturelletv',
    image: '/projects/laculturelletv.png',
    tags: ['Laravel', 'Inertia', 'React'],
    link: 'https://laculturelletv.bj/',
    fr: { category: 'Vidéo', desc: 'Plateforme de vidéos et de rediffusion de lives YouTube.' },
    en: { category: 'Video', desc: 'Video platform with replays of YouTube live streams.' },
  },
  {
    title: 'GoldenBridge',
    image: '/projects/goldenbridge.png',
    tags: ['Next.js', 'Web3'],
    link: 'https://stake-easy.vercel.app/',
    fr: { category: 'Web3', desc: 'Plateforme de staking. Stage en développement frontend.' },
    en: { category: 'Web3', desc: 'Staking platform. Frontend development internship.' },
  },
  {
    title: 'beninjeux.bj',
    image: '/projects/benin.png',
    tags: ['Symfony', 'MySQL'],
    link: 'https://beninjeux.bj',
    fr: { category: 'Plateforme web', desc: 'Plateforme de quiz interactifs monétisés.' },
    en: { category: 'Web platform', desc: 'Monetized interactive quiz platform.' },
  },
];

// --- AUTRES PROJETS (projets d'apprentissage, affichés en bas) ---
export const OTHER_PROJECTS = [
  {
    title: 'DJAYE',
    tags: ['Flutter', 'Dart', 'Firebase'],
    link: null,
    fr: { desc: 'Assistant personnel intelligent sur mobile.' },
    en: { desc: 'Smart personal assistant on mobile.' },
  },
  {
    title: 'TrellTech',
    tags: ['React Native', 'API Trello'],
    link: null,
    fr: { desc: "Application mobile de gestion de tableaux connectée à l'API Trello." },
    en: { desc: 'Mobile board management app connected to the Trello API.' },
  },
  {
    title: 'Pineapple Movies',
    tags: ['Next.js', 'Tailwind'],
    link: 'https://pineapple2025.vercel.app/',
    fr: { desc: "Cinémathèque interactive connectée à l'API TMDB." },
    en: { desc: 'Interactive movie library connected to the TMDB API.' },
  },
  {
    title: 'YOWL',
    tags: ['Laravel', 'Vue.js', 'API'],
    link: 'https://yowlhewo.netlify.app/',
    fr: { desc: 'Espace de commentaires et de discussion.' },
    en: { desc: 'Comment and discussion space.' },
  },
  {
    title: 'Post-it App',
    tags: ['Vue.js', 'LocalStorage'],
    link: 'https://postit-app-zeta.vercel.app/',
    fr: { desc: 'Gestionnaire de tâches avec sauvegarde locale et glisser-déposer.' },
    en: { desc: 'Task manager with local storage and drag and drop.' },
  },
];

// --- COMPÉTENCES (groupées) ---
export const SKILL_GROUPS = [
  {
    key: 'mobile',
    fr: { label: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod', 'Dio', 'Notifications push', 'Publication App Store et Google Play'] },
    en: { label: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod', 'Dio', 'Push notifications', 'App Store and Google Play publishing'] },
  },
  {
    key: 'web',
    fr: { label: 'Web', items: ['Next.js', 'React', 'Vue.js', 'NestJS', 'Laravel', 'Symfony'] },
    en: { label: 'Web', items: ['Next.js', 'React', 'Vue.js', 'NestJS', 'Laravel', 'Symfony'] },
  },
  {
    key: 'data',
    fr: { label: 'Données', items: ['API REST', 'PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'] },
    en: { label: 'Data', items: ['REST APIs', 'PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'] },
  },
  {
    key: 'design',
    fr: { label: 'Design', items: ['Figma'] },
    en: { label: 'Design', items: ['Figma'] },
  },
  {
    key: 'method',
    fr: { label: 'Méthode', items: ['Développement assisté par IA (Claude Code)', 'Git', 'Docker'] },
    en: { label: 'Workflow', items: ['AI-assisted development (Claude Code)', 'Git', 'Docker'] },
  },
];
