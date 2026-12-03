// Textes d'interface (refonte v2). Le contenu des projets, du parcours et de la stack est dans data/projects.js.
export const translations = {
  fr: {
    nav: { projects: 'Projets', journey: 'Parcours', stack: 'Stack', contact: 'Contact', cta: 'Me contacter', lang: 'EN', langLabel: 'Switch to English' },
    hero: {
      status: 'DISPONIBLE DÈS LE 7 DÉCEMBRE 2026 · FREELANCE · TÉLÉTRAVAIL',
      // a: true = mot en couleur d'accent
      title: [
        ['Je'], ['conçois'], ['des'], ['plateformes'], ['web', true], ['et'], ['des'], ['applis'], ['mobiles,', true],
        ['de'], ["l'idée"], ["jusqu'en"], ['production.', true],
      ],
      lead: "Dédé Honorine GABIAM, développeuse full-stack web et mobile. Une appli Flutter publiée sur l'App Store et Google Play, et une dizaine de plateformes livrées, du MVP à la mise en ligne.",
      work: 'Voir mes projets',
      cv: 'Télécharger mon CV',
    },
    projects: {
      tag: '[ PROJETS EN PRODUCTION ]',
      title: ["Ce que j'ai", 'livré'],
      intro: 'Chaque projet en vue ordinateur et vue téléphone : le web est responsive, les applis sont publiées.',
      filtersLabel: 'Filtrer les projets',
      filters: { all: 'Tous', mobile: 'Mobile', web: 'Web', saas: 'SaaS' },
      desktop: 'VUE PC',
      mobile: 'VUE TÉLÉPHONE',
      app: 'APPLI FLUTTER',
      offline: 'Hors ligne · captures disponibles',
      paused: 'Plateforme en pause',
      simplified: 'Écrans simplifiés en attendant les vraies captures.',
    },
    journey: { title: ['MON', 'PARCOURS'], ready: '> Disponible pour une mission dès le 7 décembre 2026_' },
    stack: {
      tag: '[ ARSENAL TECHNIQUE ]',
      title: ['Ma', 'stack'],
      intro: "Du mobile Flutter au back-end, les outils que j'utilise en production.",
      label: 'Technologies',
      domains: '[ COMPÉTENCES PAR DOMAINE ]',
    },
    contact: {
      tag: 'INITIALISER LA CONNEXION',
      title: ['Un projet web ou mobile ?', 'Parlons-en.'],
      location: 'Cotonou, Bénin · Télétravail',
      cv: 'Télécharger mon CV',
    },
    footer: { made: 'Conçu et développé avec Next.js' },
  },

  en: {
    nav: { projects: 'Projects', journey: 'Journey', stack: 'Stack', contact: 'Contact', cta: 'Contact me', lang: 'FR', langLabel: 'Passer en français' },
    hero: {
      status: 'AVAILABLE FROM DECEMBER 7, 2026 · FREELANCE · REMOTE',
      title: [
        ['I'], ['build'], ['web', true], ['platforms'], ['and'], ['mobile', true], ['apps,'], ['from'], ['idea'], ['to'], ['production.', true],
      ],
      lead: 'Dédé Honorine GABIAM, full-stack web and mobile developer. A Flutter app published on the App Store and Google Play, and about ten platforms delivered, from MVP to launch.',
      work: 'View my projects',
      cv: 'Download my resume',
    },
    projects: {
      tag: '[ PROJECTS IN PRODUCTION ]',
      title: ["What I've", 'shipped'],
      intro: 'Every project in desktop and mobile view: the web is responsive, the apps are published.',
      filtersLabel: 'Filter projects',
      filters: { all: 'All', mobile: 'Mobile', web: 'Web', saas: 'SaaS' },
      desktop: 'DESKTOP VIEW',
      mobile: 'MOBILE VIEW',
      app: 'FLUTTER APP',
      offline: 'Offline · screenshots available',
      paused: 'Platform on hold',
      simplified: 'Simplified screens until the real screenshots are added.',
    },
    journey: { title: ['MY', 'JOURNEY'], ready: '> Available for a project from December 7, 2026_' },
    stack: {
      tag: '[ TECH ARSENAL ]',
      title: ['My', 'stack'],
      intro: 'From Flutter mobile to back end, the tools I use in production.',
      label: 'Technologies',
      domains: '[ SKILLS BY AREA ]',
    },
    contact: {
      tag: 'INITIATE CONNECTION',
      title: ['A web or mobile project?', "Let's talk."],
      location: 'Cotonou, Benin · Remote',
      cv: 'Download my resume',
    },
    footer: { made: 'Designed and built with Next.js' },
  },
};
