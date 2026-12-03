// Contenu du portfolio (refonte v2), en français et en anglais.
//
// CAPTURES D'ÉCRAN
// Chaque projet a son dossier : public/projects/<slug>/
//   desktop.(webp|png|jpg|jpeg)      vue ordinateur
//   mobile.(webp|png|jpg|jpeg)       vue téléphone
//   mobile-dark.(webp|png|jpg|jpeg)  (Impact Business uniquement) thème sombre de l'appli pour le hero
// Tant qu'un fichier n'existe pas, l'écran simplifié de la maquette s'affiche à la place.
// La détection se fait au build (app/page.js) : il suffit de déposer le fichier et de redéployer.

export const CV_URL = '/Honorine_GABIAM_CV_Flutter.pdf';

export const CONTACT = {
  email: 'honorine.gabiam@epitech.eu',
  phone: '+229 01 65 43 50 50',
  phoneHref: 'tel:+2290165435050',
  github: 'https://github.com/Honorine684',
  linkedin: 'https://linkedin.com/in/honorine-gabiam-a22679279',
};

export const STATS = [
  { n: 10, suffix: '+', fr: 'plateformes livrées', en: 'platforms delivered' },
  { n: 2, suffix: '', fr: 'stores : App Store et Google Play', en: 'stores: App Store and Google Play' },
  { n: 70, suffix: '+', fr: 'utilisateurs VibenGo', en: 'VibenGo users' },
  { n: 490, suffix: '+', fr: 'scans en 3 mois', en: 'scans in 3 months' },
];

// cat : catégories pour les filtres (mobile, web, saas)
// app : true si la vue téléphone est une appli publiée (écran clair)
// offline : true si le site n'est plus en ligne
// paused : true si la plateforme est en ligne mais sans contenu (pas de lien ni de capture)
export const PROJECTS = [
  {
    slug: 'impact-business',
    name: 'Impact Business',
    color: '#FBBF24',
    cat: ['mobile', 'web'],
    app: true,
    url: 'mag-impactbusiness.com',
    tech: ['Flutter', 'Riverpod', 'Dio', 'Laravel', 'Next.js'],
    links: [
      { fr: 'App Store', en: 'App Store', href: 'https://apps.apple.com/bj/app/impact-business/id6804659329?l=fr-FR' },
      { fr: 'Google Play', en: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.impactbusiness.impact_business_mobile' },
      { fr: 'Site web', en: 'Website', href: 'https://mag-impactbusiness.com/' },
    ],
    fr: {
      kicker: 'Appli publiée + site web',
      desc: "Plateforme de publication et de lecture d'articles et de magazines. L'appli Flutter est sur les deux stores (Riverpod, API REST avec Dio, jeton sécurisé, push, thème clair et sombre), le site en Laravel et Next.js.",
    },
    en: {
      kicker: 'Published app + website',
      desc: 'Article and magazine publishing and reading platform. The Flutter app is on both stores (Riverpod, REST API with Dio, secure token, push, light and dark theme), the website runs on Laravel and Next.js.',
    },
  },
  {
    slug: 'vibengo',
    name: 'VibenGo',
    color: '#5EE6A0',
    cat: ['saas', 'web'],
    url: 'vibeango.com',
    tech: ['NestJS', 'Next.js', 'Dodo Payments'],
    links: [{ fr: 'Voir le site', en: 'Visit site', href: 'https://vibeango.com/' }],
    fr: {
      kicker: 'SaaS · Cofondatrice technique',
      desc: 'QA automatisée pour no-coders et vibe coders : tests sur appareils et navigateurs réels, rapports de bugs en langage clair. Paiement Dodo Payments, 70+ utilisateurs et 490+ scans en 3 mois.',
    },
    en: {
      kicker: 'SaaS · Technical co-founder',
      desc: 'Automated QA for no-coders and vibe coders: tests on real devices and browsers, bug reports in plain language. Dodo Payments billing, 70+ users and 490+ scans in 3 months.',
    },
  },
  {
    slug: 'gestion-patop',
    name: 'Gestion Patop',
    color: '#60A5FA',
    cat: ['web', 'mobile'],
    url: 'gestionpatop.com',
    tech: ['Laravel', 'Inertia', 'Vue.js', 'PWA'],
    links: [{ fr: 'Voir le site', en: 'Visit site', href: 'https://gestionpatop.com/' }],
    fr: {
      kicker: 'PWA · Hors connexion',
      desc: "Gestion des opérations de transfert d'argent. S'installe comme une appli, fonctionne sans réseau et synchronise les données au retour de la connexion.",
    },
    en: {
      kicker: 'PWA · Offline-first',
      desc: 'Money transfer operations management. Installs like an app, works without a network and syncs data when the connection comes back.',
    },
  },
  {
    slug: 'sunalaa',
    name: 'Sunalaa',
    color: '#A78BFA',
    cat: ['web'],
    offline: true,
    url: 'sunalaa.com',
    tech: ['Next.js 14', 'NestJS', 'Docker', 'Caddy'],
    links: [],
    fr: {
      kicker: 'Plateforme web · FR/EN',
      desc: 'Plateforme communautaire de fidélité bilingue : collecte de points, parrainage sur 3 niveaux, missions, classement, boutique de formations et back-office complet.',
    },
    en: {
      kicker: 'Web platform · FR/EN',
      desc: 'Bilingual community loyalty platform: points collection, 3-level referrals, missions, leaderboard, course shop and a full back office.',
    },
  },
  {
    slug: 'laculturelletv',
    name: 'laculturelletv',
    color: '#FB7185',
    cat: ['web'],
    url: 'laculturelletv.bj',
    tech: ['Laravel', 'Inertia', 'React'],
    links: [{ fr: 'Voir le site', en: 'Visit site', href: 'https://laculturelletv.bj/' }],
    fr: { kicker: 'Plateforme vidéo', desc: 'Publication de vidéos et rediffusion de lives YouTube.' },
    en: { kicker: 'Video platform', desc: 'Video publishing and replays of YouTube live streams.' },
  },
  {
    slug: 'goldenbridge',
    name: 'GoldenBridge',
    color: '#22D3EE',
    cat: ['web'],
    url: 'stake-easy.vercel.app',
    tech: ['Next.js', 'Web3'],
    links: [{ fr: 'Voir le site', en: 'Visit site', href: 'https://stake-easy.vercel.app/' }],
    fr: { kicker: 'Web3 · Stage frontend', desc: 'Plateforme de staking et de gestion de token, avec intégration de smart contracts.' },
    en: { kicker: 'Web3 · Frontend internship', desc: 'Staking and token management platform, with smart contract integration.' },
  },
  {
    slug: 'beninjeux',
    name: 'beninjeux.bj',
    color: '#FB923C',
    cat: ['web'],
    paused: true,
    url: 'beninjeux.bj',
    tech: ['Symfony', 'Twig', 'MySQL'],
    links: [],
    fr: { kicker: 'Plateforme web', desc: 'Quiz interactifs à choix multiples, monétisés par la publicité.' },
    en: { kicker: 'Web platform', desc: 'Interactive multiple-choice quizzes, monetized through advertising.' },
  },
];

export const STEPS = [
  {
    color: '#5EE6A0',
    fr: { date: 'Mai 2026 à nov. 2026', title: 'Programme Entrepreneurship from Benin to World', desc: 'Future Studio. Le programme dans lequel est né VibenGo.' },
    en: { date: 'May 2026 to Nov 2026', title: 'Entrepreneurship from Benin to World program', desc: 'Future Studio. The program where VibenGo was born.' },
  },
  {
    color: '#22D3EE',
    fr: { date: 'Janv. 2026 à mars 2026', title: 'Stage développement frontend Next.js', desc: 'GoldenBridge. Plateforme Web3 de staking et intégration de smart contracts.' },
    en: { date: 'Jan 2026 to Mar 2026', title: 'Next.js frontend development internship', desc: 'GoldenBridge. Web3 staking platform and smart contract integration.' },
  },
  {
    color: '#A78BFA',
    fr: { date: 'Juil. 2025 à mars 2026', title: 'Développement full-stack', desc: 'Epitech Bénin (Coding Academy). Formation intensive en développement web et mobile.' },
    en: { date: 'Jul 2025 to Mar 2026', title: 'Full-stack development', desc: 'Epitech Benin (Coding Academy). Intensive web and mobile development program.' },
  },
  {
    color: '#FACC15',
    fr: { date: 'Déc. 2024 à mai 2025', title: "Développement d'applications mobiles (Flutter)", desc: 'Tita Formation, Bénin.' },
    en: { date: 'Dec 2024 to May 2025', title: 'Mobile app development (Flutter)', desc: 'Tita Formation, Benin.' },
  },
  {
    color: '#60A5FA',
    fr: { date: 'Nov. 2021 à mai 2024', title: 'Licence professionnelle en systèmes informatiques et logiciels', desc: 'UATM, Gasa Formation.' },
    en: { date: 'Nov 2021 to May 2024', title: "Professional bachelor's degree in computer systems and software", desc: 'UATM, Gasa Formation.' },
  },
];

export const TECHS = [
  ['FLUTTER', '#60A5FA'], ['DART', '#2DD4BF'], ['RIVERPOD', '#5EE6A0'], ['DIO', '#7DD3FC'],
  ['NEXT.JS', '#F4F4F5'], ['REACT', '#67E8F9'], ['VUE.JS', '#86EFAC'], ['NESTJS', '#F43F5E'],
  ['LARAVEL', '#F87171'], ['SYMFONY', '#E5E7EB'], ['POSTGRESQL', '#6366F1'], ['MYSQL', '#38BDF8'],
  ['MONGODB', '#4ADE80'], ['FIREBASE', '#FACC15'], ['DOCKER', '#3B82F6'], ['GIT', '#FB923C'], ['FIGMA', '#F97316'],
];

export const DOMAINS = [
  { fr: ['MOBILE', 'Flutter, Dart, Riverpod, Dio, notifications push, App Store et Google Play'], en: ['MOBILE', 'Flutter, Dart, Riverpod, Dio, push notifications, App Store and Google Play'] },
  { fr: ['WEB', 'Next.js, React, Vue.js, NestJS, Laravel, Symfony'], en: ['WEB', 'Next.js, React, Vue.js, NestJS, Laravel, Symfony'] },
  { fr: ['DONNÉES', 'API REST, PostgreSQL, MySQL, MongoDB, Firebase'], en: ['DATA', 'REST APIs, PostgreSQL, MySQL, MongoDB, Firebase'] },
  { fr: ['DESIGN', 'Figma, intégration fidèle de maquettes'], en: ['DESIGN', 'Figma, faithful mockup implementation'] },
  { fr: ['MÉTHODE', 'Développement assisté par IA (Claude Code), Git, Docker'], en: ['WORKFLOW', 'AI-assisted development (Claude Code), Git, Docker'] },
];
