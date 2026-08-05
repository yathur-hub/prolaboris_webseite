export interface TeamMember {
  id: string;
  name: string;
  title: string;
  education: string;
  imageUrl: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'anna-marie',
    name: 'Anna-Marie',
    title: 'Case Managerin',
    education: 'MSc in Psychologie, PhD-Kandidatin Sozialpsychologie',
    imageUrl: '/team/anne_marie.avif',
  },
  {
    id: 'jelena',
    name: 'Jelena',
    title: 'Case Managerin',
    education: 'BA Psychologie, Produkt Management',
    imageUrl: '/team/jelena.avif',
  },
  {
    id: 'beatrice',
    name: 'Béatrice',
    title: 'Case Managerin',
    education: 'Dipl. psychosoziale Beraterin SGfB, Supervisorin und Coach BSO, Transaktionsanalytikerin CTA',
    imageUrl: '/team/beatrice.avif',
  },
  {
    id: 'roger',
    name: 'Roger',
    title: 'Case Manager',
    education: 'HR-Experte, BSc Business Administration',
    imageUrl: '/team/roger.avif',
  },
  {
    id: 'rene-bless',
    name: 'René Bless',
    title: 'CEO & Co-Founder',
    education: 'EMBA HSG Business Engineering',
    imageUrl: '/team/rene.avif',
  },
  {
    id: 'maria',
    name: 'Maria',
    title: 'Chief People Officer & Co-Founder',
    education: 'HR-Expertin',
    imageUrl: '/team/maria.avif',
  },
  {
    id: 'fabian',
    name: 'Fabian',
    title: 'Chief Marketing Officer',
    education: 'BASc Sports Management (FHGR)',
    imageUrl: '/team/fabian.avif',
  },
  {
    id: 'pascal',
    name: 'Pascal',
    title: 'Finance Manager',
    education: 'Treuhänder mit eidgenössischem Fachausweis',
    imageUrl: '/team/pascal.avif',
  },
  {
    id: 'yathur',
    name: 'Yathur',
    title: 'Fundraising Manager',
    education: 'MBA-Kandidat Strategie, Daten & Projektmanagement',
    imageUrl: '/team/yathur.png',
  },
  {
    id: 'fabio',
    name: 'Fabio',
    title: 'Fundraising Manager',
    education: 'Finanzplaner mit eidgenössischem Fachausweis',
    imageUrl: '/team/fabio.png',
  },
];
