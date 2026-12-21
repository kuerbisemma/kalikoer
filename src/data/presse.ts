// Presseartikel zu den Konzerten. Ein neuer Artikel ist ein neuer Eintrag hier
// plus PDF und Ausschnittbild (gleicher Dateiname) in public/presse/.
// Zitate, Überschriften und Ausschnitte bleiben in beiden Sprachversionen im Original.

export type PressKind = 'review' | 'preview';

export interface PressArticle {
  /** Dateiname in public/presse/ (ohne Endung) und Adresse der Leseseite */
  slug: string;
  /** Kennung des Konzerts, an dessen Archiv-Karte der Artikel hängt */
  concert: string;
  concertTitle: string;
  kind: PressKind;
  headline: string;
  author: string;
  source: string;
  date: string;
  isoDate: string;
  /** Einleitung in eigenen Worten – der Artikel selbst erscheint nur als Ausschnitt */
  intro: string;
  alt: string;
  width: number;
  height: number;
  /** Wörtliches Zitat für die Archiv-Karte */
  quote?: string;
}

export const pressArticles: PressArticle[] = [
  {
    slug: '2026-12-19-reise-vom-dunkel-ins-licht',
    concert: 'shine-little-light',
    concertTitle: 'Shine little light',
    kind: 'review',
    headline: 'Erlebnisreiche Reise vom Dunkel ins Licht',
    author: 'Christoph Pfister',
    source: 'Allgäuer Anzeigeblatt',
    date: '19. Dezember 2026',
    isoDate: '2026-12-19',
    intro: 'Christoph Pfister bespricht das Adventskonzert „Shine little light“ in der Pfarrkirche Maria Heimsuchung in Sonthofen. Er geht auf die Werke von Ola Gjeilo, John Trotta, Greg Gilpin und Laura Jēkabsone ein und hebt das Zusammenspiel mit Klavier und Violoncello hervor.',
    alt: 'Zeitungsausschnitt aus dem Allgäuer Anzeigeblatt vom 19. Dezember 2026: Konzertkritik „Erlebnisreiche Reise vom Dunkel ins Licht“ von Christoph Pfister mit einem Foto des Chors in der Kirche Maria Heimsuchung in Sonthofen. Der vollständige Text steht im verlinkten PDF.',
    width: 2200,
    height: 1601,
    quote: 'Chormusik auf hohem Niveau. Facettenreich. Unprätentiös. Stimmungsvoll.'
  },
  {
    slug: '2026-07-29-bella-ciao-laesst-die-bude-wackeln',
    concert: 'are-you-still-listening',
    concertTitle: 'Are you still listening?',
    kind: 'review',
    headline: '„Bella Ciao“ lässt die Bude wackeln',
    author: 'Stefan Binzer',
    source: 'Allgäuer Anzeigeblatt',
    date: '29. Juli 2026',
    isoDate: '2026-07-29',
    intro: 'Stefan Binzer berichtet von den beiden Konzerten in Blaichach und Immenstadt: vom vielstimmigen Klangteppich zu „Game of Thrones“ über „Bella Ciao“ bis zu „Fix You“, von den beiden jungen Moderatorinnen und vom Applaus im Stehen am Schluss. Nebenbei erklärt er, woher der Name kalikoer kommt.',
    alt: 'Zeitungsausschnitt aus dem Allgäuer Anzeigeblatt vom 29. Juli 2026: Konzertkritik „‚Bella Ciao‘ lässt die Bude wackeln“ von Stefan Binzer mit einem Foto des Chors in der Erlöserkirche Immenstadt. Der vollständige Text steht im verlinkten PDF.',
    width: 2200,
    height: 1310,
    quote: 'Am Ende der beiden Konzerte gab es Ovationen im Stehen.'
  },
  {
    slug: '2026-07-14-leichtigkeit-mit-anspruch',
    concert: 'are-you-still-listening',
    concertTitle: 'Are you still listening?',
    kind: 'preview',
    headline: '„Leichtigkeit“ mit Anspruch',
    author: 'Marion Bässler',
    source: 'Allgäuer Anzeigeblatt',
    date: '14. Juli 2026',
    isoDate: '2026-07-14',
    intro: 'Vor den beiden Juli-Konzerten stellt Marion Bässler das Programm „Are you still listening?“ vor: Musik aus Streaming-Serien und -Filmen, einmal in einer Blaichacher Scheune und einmal in der Erlöserkirche Immenstadt. Chorleiter Johannes Golda erzählt, wie die Idee entstand und warum er damit ein jüngeres Publikum erreichen möchte.',
    alt: 'Zeitungsausschnitt aus dem Allgäuer Anzeigeblatt vom 14. Juli 2026: Vorbericht „‚Leichtigkeit‘ mit Anspruch“ von Marion Bässler mit einem Foto des Chors bei einem Auftritt. Der vollständige Text steht im verlinkten PDF.',
    width: 2200,
    height: 2985
  }
];

export function pressForConcert(concert: string) {
  const articles = pressArticles.filter((article) => article.concert === concert);
  return {
    review: articles.find((article) => article.kind === 'review'),
    previews: articles.filter((article) => article.kind === 'preview')
  };
}

export function pressHref(article: PressArticle, language: 'de' | 'allg') {
  return `${language === 'allg' ? '/allg' : ''}/presse/${article.slug}.html`;
}
