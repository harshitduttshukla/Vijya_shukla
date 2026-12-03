// Contextual links from informational guides and blog posts to the Mumbai commercial pages.
// Each page gets anchors that match its topic, so the links read naturally and stay varied.

const areaLinks = [
  { path: '/scaffolding-on-rent-andheri', label: 'Andheri' },
  { path: '/scaffolding-on-rent-powai', label: 'Powai' },
  { path: '/scaffolding-on-rent-thane', label: 'Thane' },
  { path: '/scaffolding-on-rent-navi-mumbai', label: 'Navi Mumbai' }
];

const defaults = {
  text: 'Shukla Scaffolding supplies scaffolding on rent and sale across Mumbai from its yard in Sakinaka, with erection and dismantling labour.',
  links: [
    { path: '/scaffolding-rental-mumbai', label: 'Scaffolding rental services' },
    { path: '/scaffolding-labour-mumbai', label: 'Erection & dismantling labour' },
    { path: '/scaffolding-material-mumbai', label: 'Scaffolding material for sale' }
  ]
};

const byPath = {
  '/scaffolding-guide': {
    text: 'Planning a project in Mumbai? We supply the systems covered in this guide on rent or sale, with labour.',
    links: [
      { path: '/scaffolding-rental-mumbai', label: 'Scaffolding rental services' },
      { path: '/scaffolding-labour-mumbai', label: 'Erection & dismantling labour' },
      { path: '/scaffolding-material-mumbai', label: 'Scaffolding material supplier' }
    ]
  },
  '/what-is-scaffolding': {
    text: 'Need scaffolding for a building, painting or repair job in Mumbai? We provide material and trained labour.',
    links: [
      { path: '/scaffolding-rental-mumbai', label: 'Hire scaffolding in Mumbai' },
      { path: '/scaffolding-labour-mumbai', label: 'Scaffolding erection labour' },
      { path: '/aluminium-scaffolding-on-rent-mumbai', label: 'Aluminium tower on rent' }
    ]
  },
  '/types-of-scaffolding': {
    text: 'Most of the types on this page are available on rent in Mumbai: H-frame, Cuplock, MS pipes and clamps, and aluminium towers.',
    links: [
      { path: '/scaffolding-rental-mumbai', label: 'Scaffolding on rent in Mumbai' },
      { path: '/aluminium-scaffolding-on-rent-mumbai', label: 'Aluminium mobile tower on rent' },
      { path: '/scaffolding-labour-mumbai', label: 'Erection & dismantling labour' },
      { path: '/scaffolding-material-mumbai', label: 'Buy scaffolding material' }
    ]
  },
  '/scaffolding-material-parts': {
    text: 'Need these parts for a site in Mumbai? Frames, Cuplock, pipes, clamps, props, jacks and ladders are available.',
    links: [
      { path: '/scaffolding-material-mumbai', label: 'Scaffolding material supplier' },
      { path: '/scaffolding-rental-mumbai', label: 'Rent scaffolding parts' }
    ]
  },
  '/h-frame-scaffolding': {
    text: 'H-frame and MS H-frame scaffolding is available on rent in Mumbai, with labour to erect and dismantle it.',
    links: [
      { path: '/scaffolding-rental-mumbai', label: 'H-frame scaffolding on rent in Mumbai' },
      { path: '/scaffolding-labour-mumbai', label: 'H-frame erection labour' },
      { path: '/scaffolding-material-mumbai', label: 'Buy H-frame scaffolding' }
    ]
  },
  '/cuplock-scaffolding': {
    text: 'Cuplock scaffolding is available on rent in Mumbai for construction, shuttering support and access towers.',
    links: [
      { path: '/scaffolding-rental-mumbai', label: 'Cuplock scaffolding on rent in Mumbai' },
      { path: '/scaffolding-labour-mumbai', label: 'Cuplock erection labour' },
      { path: '/scaffolding-material-mumbai', label: 'Buy Cuplock material' }
    ]
  },
  '/aluminium-scaffolding': {
    text: 'Aluminium mobile towers in all common heights are available on rent across Mumbai.',
    links: [
      { path: '/aluminium-scaffolding-on-rent-mumbai', label: 'Aluminium tower rental' },
      { path: '/scaffolding-rental-mumbai', label: 'All scaffolding rental options' }
    ]
  },
  '/mobile-scaffolding': {
    text: 'Need a mobile tower for a few days? Aluminium mobile scaffolding is available on rent in Mumbai.',
    links: [
      { path: '/aluminium-scaffolding-on-rent-mumbai', label: 'Mobile scaffolding rental in Mumbai' },
      { path: '/scaffolding-rental-mumbai', label: 'Other scaffolding on rent' }
    ]
  },
  '/scaffolding-safety': {
    text: 'Our labour team erects and dismantles H-frame and Cuplock scaffolding on Mumbai sites.',
    links: [
      { path: '/scaffolding-labour-mumbai', label: 'Trained erection & dismantling labour' },
      { path: '/scaffolding-rental-mumbai', label: 'Scaffolding on rent with labour' }
    ]
  },
  '/cantilever-scaffolding': {
    text: 'Where the ground is available, ordinary H-frame or Cuplock scaffolding is usually simpler. Both are available on rent in Mumbai.',
    links: [
      { path: '/scaffolding-rental-mumbai', label: 'H-frame and Cuplock on rent' },
      { path: '/scaffolding-labour-mumbai', label: 'Erection & dismantling labour' }
    ]
  },
  '/blog/hiring-mumbai-scaffolding-supplier-outside-mumbai': {
    text: 'Shukla Scaffolding takes large scaffolding contracts outside Mumbai, with material and labour sent from Mumbai.',
    links: [
      { path: '/scaffolding-supplier-pune-ahmedabad', label: 'Large projects in Pune, Ahmedabad and other cities' },
      { path: '/scaffolding-labour-mumbai', label: 'Erection & dismantling labour' }
    ]
  },
  '/suspended-scaffolding': {
    text: 'For façade painting and repair in Mumbai, H-frame scaffolding from the ground is often a practical alternative to a suspended platform.',
    links: [
      { path: '/scaffolding-rental-mumbai', label: 'Façade scaffolding on rent' },
      { path: '/scaffolding-labour-mumbai', label: 'Scaffolding labour for façade work' }
    ]
  }
};

// Area links only where readers are likely choosing a supplier for a site in Mumbai.
const showAreas = new Set([
  '/scaffolding-guide', '/what-is-scaffolding', '/types-of-scaffolding', '/h-frame-scaffolding', '/cuplock-scaffolding',
  '/blog/scaffolding-rent-price-mumbai', '/blog/scaffolding-for-society-painting-mumbai', '/blog/checklist-before-renting-scaffolding',
  '/blog/scaffolding-rent-vs-buy'
]);

export const commercialLinksFor = (path) => ({ ...(byPath[path] || defaults), areas: showAreas.has(path) ? areaLinks : [] });
