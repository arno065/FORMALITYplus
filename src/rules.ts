import isoCodes from './countries.json';
import hagueData from './hague.json';

const regions = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames(['fr'], { type: 'region' }) : undefined;
export const country = (code: string) => regions?.of(code) ?? code;
export const flag = (code: string) => String.fromCodePoint(...[...code].map(letter => 127397 + letter.charCodeAt(0)));
export const countries = isoCodes.map(code => ({ code, name: country(code) })).sort((a, b) => a.name.localeCompare(b.name, 'fr'));
export const checkedAt = '2026-12-07';
export const sources = {
  eu: { name: 'Règlement (UE) 2016/1191', detail: 'Articles 2 et 4 · Dispense pour les documents publics couverts', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32016R1191' },
  hague: { name: 'Convention Apostille de 1961', detail: 'Tableau des parties, dates d’effet et objections', url: 'https://www.hcch.net/en/instruments/conventions/status-table/?cid=41' },
  fr: { name: 'Mariage d’un Français à l’étranger', detail: 'CCAM et transcription de l’acte étranger', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F21614' },
  localFR: { name: 'Mariage en France', detail: 'Dépôt du dossier et validité des actes', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F930' },
  ofpra: { name: 'Ofpra · Je souhaite me marier', detail: 'Démarches pour les personnes protégées en France', url: 'https://www.ofpra.gouv.fr/je-souhaite-me-marier' },
  dk: { name: 'Agence danoise du droit de la famille', detail: 'Conditions et certificat de situation matrimoniale', url: 'https://familieretshuset.dk/familieretshuset/en/your-life-situation/international-marriages/' },
  pt: { name: 'Portugal · Ouvrir le dossier de mariage', detail: 'Portail gouvernemental · Pièces, coût du registre et modalités de dépôt', url: 'https://www.gov.pt/servicos/iniciar-o-processo-de-casamento' },
  ptGuide: { name: 'Portugal · Guide du registre civil', detail: 'Institut des registres et du notariat · Validité du certificat de capacité', url: 'https://irn.justica.gov.pt/Servicos/Cidadao/Casamento/Organizar-o-casamento' },
  it: { name: 'Italie · Certificat de capacité allemand', detail: 'Ministère allemand des Affaires étrangères · Ehefähigkeitszeugnis', url: 'https://italien.diplo.de/it-de/service/07-konsularinfoa-z/eheschliessung-1589254' },
  de: { name: 'Allemagne · Inscription d’un mariage étranger', detail: 'Ministère allemand des Affaires étrangères · Inscription au registre', url: 'https://uae.diplo.de/ae-de/service/2466388-2466388' },
  br: { name: 'Brésil · Enregistrer un mariage à l’étranger', detail: 'Ministère brésilien des Relations extérieures · Registre de mariage', url: 'https://www.gov.br/pt-br/servicos/registrar-casamento-no-exterior' },
  jp: { name: 'Japon · Déclarer un mariage', detail: 'Réseau diplomatique japonais · Mise à jour du registre familial', url: 'https://www.seattle.us.emb-japan.go.jp/itpr_ja/00_000127.html' },
  dkFee: { name: 'Danemark · Frais du certificat', detail: 'Agence du droit de la famille · Demande de certificat de situation matrimoniale', url: 'https://familieretshuset.dk/emner/internationale-aegteskaber/ansoeg-om-proevelsesattest/' },
  dkTime: { name: 'Danemark · Délais du certificat', detail: 'Agence du droit de la famille · Délai pour un dossier complet', url: 'https://familieretshuset.dk/familieretshuset/en/your-life-situation/international-marriages/processing-time-for-certificates-of-marital-status/' },
  caTh: { name: 'Canada · Mariage en Thaïlande', detail: 'Services de l’ambassade à Bangkok · Affidavit et rendez-vous', url: 'https://www.international.gc.ca/country-pays/thailand-thailande/bangkok-info.aspx?lang=eng' },
  us: { name: 'États-Unis · Mariage à l’étranger', detail: 'Department of State · Affidavit of eligibility to marry', url: 'https://travel.state.gov/en/international-travel/living-abroad/marriage.html' },
  ma: { name: 'France–Maroc · Coopération judiciaire', detail: 'Référence officielle à la convention du 10 août 1981', url: 'https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000001502597' },
  proxy: { name: 'Code civil français', detail: 'Article 146-1 · Présence du ressortissant français', url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006421990' },
} satisfies Record<string, { name: string; detail: string; url: string }>;
export type Source = typeof sources[keyof typeof sources];
export type Auth = 'Exemption' | 'Apostille' | 'Légalisation possible' | 'À confirmer';
export type Person = {
  nationality: string;
  other: string;
  protection: 'none' | 'refugee' | 'stateless' | 'subsidiary';
  history: 'single' | 'divorced' | 'widowed';
  birthMissing: boolean;
  birthIssuer?: string;
  nonLatin: boolean;
  divorceCountry: string;
};
export type Scenario = {
  a: Person;
  b: Person;
  place: string;
  residence: string;
  ceremony: 'civil' | 'proxy' | 'religious';
  date: string;
  weddingDate?: string;
};
export type Step = {
  id: string;
  phase: 1 | 2 | 3;
  title: string;
  description: string;
  authority: string;
  source?: Source;
  documents: { label: string; auth?: Auth; months?: number; note?: string }[];
};
const person = (nationality: string): Person => ({ nationality, other: '', protection: 'none', history: 'single', birthMissing: false, nonLatin: false, divorceCountry: '' });
export const initial: Scenario = { a: person('FR'), b: person('CA'), place: 'FR', residence: 'FR', ceremony: 'civil', date: '' };
const eu = new Set('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' '));
const hague: Record<string, { date: string; objections: boolean }> = hagueData;
const own = (code: string) => isoCodes.includes(code);
export function authentication(from: string, to: string, date = new Date().toISOString().slice(0, 10)): { auth: Auth; source?: Source; note: string } {
  if (!own(from) || !own(to)) return { auth: 'À confirmer', note: 'Précisez le pays émetteur et le pays destinataire.' };
  if (from === to) return { auth: 'Exemption', note: 'Acte national présenté dans son pays d’émission.' };
  if (eu.has(from) && eu.has(to)) return { auth: 'Exemption', source: sources.eu, note: 'Pour les documents publics couverts par le règlement. La reconnaissance des effets juridiques relève de règles distinctes.' };
  if ([from, to].includes('FR') && [from, to].includes('MA')) return { auth: 'Exemption', source: sources.ma, note: 'Pour les actes entrant dans le champ de la convention franco-marocaine. Vérifiez la catégorie exacte de votre acte.' };
  const a = hague[from];
  const b = hague[to];
  if (a?.date <= date && b?.date <= date) {
    if (a.objections || b.objections) return { auth: 'À confirmer', source: sources.hague, note: 'Le tableau de la HCCH signale des objections. Vérifiez leur effet sur cette paire.' };
    return { auth: 'Apostille', source: sources.hague, note: 'Régime de la Convention pour les actes publics couverts, sous réserve d’une dispense plus favorable.' };
  }
  return { auth: 'Légalisation possible', source: sources.hague, note: 'Convention non établie pour ce trajet à cette date dans le référentiel. Vérifiez les extensions territoriales et les dispenses locales.' };
}

export function roadmap(s: Scenario) {
  const steps: Step[] = [];
  const localSource = s.place === 'FR' ? sources.localFR : s.place === 'PT' ? sources.pt : s.place === 'DK' ? sources.dk : undefined;
  const filingDate = dateIso(s.date) ? s.date : undefined;
  const weddingDate = s.weddingDate && dateIso(s.weddingDate) ? s.weddingDate : undefined;
  const alerts: string[] = [];
  const all = [s.a, s.b];
  const tours: { label: string; from: string; to: string; result: ReturnType<typeof authentication> }[] = [];
  const finished = new Set<string>();
  const blocked = s.ceremony === 'proxy' && (s.place === 'FR' || all.some(p => [p.nationality, p.other].includes('FR')));
  if (blocked) alerts.push('Présence requise en France et pour les ressortissants français qui se marient à l’étranger. Revoyez le projet de cérémonie à distance.');
  else if (s.ceremony !== 'civil') alerts.push('Vérifiez les effets civils et les exigences de présence de cette cérémonie dans chaque juridiction concernée.');
  if (!localSource && s.place !== 'IT') alerts.push('Les conditions locales de célébration restent à confirmer pour ce pays.');
  all.forEach((p, index) => {
    const letter = index === 0 ? 'A' : 'B';
    const protectedPerson = p.protection !== 'none';
    const ofpra = protectedPerson && s.residence === 'FR';
    const mayUseBirth = !protectedPerson && !p.birthMissing;
    const birthIssuer = p.birthIssuer || p.nationality;
    const regime = authentication(birthIssuer, s.place, filingDate);
    const auth = regime.auth;
    if (mayUseBirth) tours.push({ label: `Acte de naissance du conjoint ${letter}`, from: birthIssuer, to: s.place, result: regime });
    const birth = mayUseBirth ? [{ label: 'Copie intégrale ou extrait d’acte de naissance selon le dossier', auth, months: s.place === 'FR' ? birthIssuer === 'FR' ? 3 : 6 : undefined, note: s.place === 'FR' ? 'Règle générale au dépôt, exceptions selon l’acte et le pays émetteur.' : s.place === 'PT' && p.nationality !== 'PT' ? 'Prévoyez une traduction en portugais si l’acte est établi dans une autre langue, selon les règles de la conservatória.' : undefined }] : [];
    const needsFrenchCertificate = !protectedPerson && [p.nationality, p.other].includes('FR') && s.place !== 'FR';
    const canadaThailand = !protectedPerson && p.nationality === 'CA' && s.place === 'TH';
    const usFrance = !protectedPerson && p.nationality === 'US' && s.place === 'FR';
    const germanInItaly = !protectedPerson && p.nationality === 'DE' && s.place === 'IT';
    const capacity = protectedPerson ? [{ label: 'Justificatif de protection et actes délivrés par l’office compétent' }]
      : needsFrenchCertificate ? [{ label: 'Certificat de capacité à mariage (CCAM)' }]
      : germanInItaly ? [{ label: 'Ehefähigkeitszeugnis · Certificat allemand de capacité matrimoniale', auth: authentication('DE', 'IT', filingDate).auth }]
      : canadaThailand ? [{ label: 'Affidavit de capacité matrimoniale · notarisation sur rendez-vous selon l’ambassade canadienne' }]
      : usFrance ? [{ label: 'Déclaration de capacité matrimoniale (affidavit), selon les pièces acceptées par la mairie' }]
      : s.place === 'PT' && p.nationality !== 'PT' ? [{ label: 'Certificat de capacité matrimoniale ou déclaration de non-délivrance', months: 6, note: 'Le délai de six mois concerne le certificat, selon le guide du registre civil portugais.' }]
      : p.nationality !== s.place ? [{ label: 'Justificatif de capacité ou de célibat, selon l’autorité locale' }] : [];
    steps.push({
      id: `prepare-${letter}`, phase: 1, title: `Préparer les pièces du conjoint ${letter}`,
      authority: ofpra ? 'Ofpra et autorité de célébration' : protectedPerson ? 'Office de protection du pays de résidence' : needsFrenchCertificate ? 'État civil et autorité française compétente' : 'État civil et autorité de célébration',
      source: ofpra ? sources.ofpra : needsFrenchCertificate ? sources.fr : germanInItaly ? sources.it : canadaThailand ? sources.caTh : usFrance ? sources.us : localSource,
      description: protectedPerson ? 'Demandez les pièces adaptées à votre statut auprès de votre office de protection. Évitez les démarches auprès des autorités du pays d’origine.' : needsFrenchCertificate ? 'Préparez le certificat de capacité à mariage auprès de l’autorité française compétente pour le lieu de célébration.' : canadaThailand ? 'Le portail canadien à Bangkok présente la notarisation et les modalités de rendez-vous.' : 'Vérifiez la liste des pièces, les langues acceptées et les conditions propres au lieu de célébration.',
      documents: [{ label: 'Justificatif d’identité' }, ...birth, ...capacity],
    });
    if (p.other) alerts.push(`Conjoint ${letter} · Déclarez les nationalités ${[...new Set([p.nationality, p.other])].map(country).join(' et ')}. Le régime d’un acte dépend de son autorité émettrice.`);
    if (p.nonLatin) alerts.push(`Conjoint ${letter} · Vérifiez la concordance des noms et de leur translittération avec votre pièce d’identité.`);
    if (p.birthMissing || p.history !== 'single') {
      const documents: Step['documents'] = [];
      if (p.birthMissing) documents.push({ label: 'Pièce de remplacement acceptée par l’autorité compétente' });
      if (p.history === 'divorced') documents.push({ label: 'Jugement de divorce définitif', auth: p.divorceCountry && !protectedPerson ? authentication(p.divorceCountry, s.place, filingDate).auth : undefined });
      if (p.history === 'widowed') documents.push({ label: 'Acte de décès et preuve du précédent mariage si demandée' });
      steps.push({ id: `exception-${letter}`, phase: 1, title: `Justifier la situation du conjoint ${letter}`, description: 'Vérifiez l’acceptation des pièces de remplacement ou la reconnaissance de la dissolution du mariage précédent.', authority: protectedPerson ? 'Office de protection et autorité de célébration' : 'Autorité de célébration', source: ofpra ? sources.ofpra : s.place === 'FR' ? sources.localFR : undefined, documents });
    }
  });
  steps.push({ id: 'ceremony', phase: 2, title: s.place === 'DK' ? 'Demander le certificat danois et organiser la cérémonie' : 'Déposer le dossier et organiser la cérémonie', description: s.place === 'FR' ? 'Vérifiez le lien avec la commune, le dépôt du dossier et la publication des bans.' : s.place === 'DK' ? 'Déposez le dossier de situation matrimoniale et vérifiez les conditions de séjour légal. Le rendez-vous de cérémonie est distinct du traitement du certificat.' : s.place === 'PT' ? 'Ouvrez le dossier à la conservatória du registre civil et vérifiez les modalités de célébration.' : 'Vérifiez les conditions de résidence, de présence et de dépôt auprès de l’autorité locale.', authority: s.place === 'DK' ? 'Agence du droit de la famille et municipalité' : s.place === 'FR' ? 'Mairie de célébration' : 'Autorité locale de célébration', source: localSource, documents: [] });
  all.forEach((p, index) => {
    const protectedPerson = p.protection !== 'none';
    const ofpra = protectedPerson && s.residence === 'FR';
    const destinations = protectedPerson ? [s.residence] : [...new Set([p.nationality, p.other].filter(Boolean))].filter(code => code !== s.place);
    for (const to of destinations) {
      const key = protectedPerson ? `protection-${index}-${to}` : `recognition-${to}`;
      if (finished.has(key)) continue;
      finished.add(key);
      const result = authentication(s.place, to, weddingDate);
      tours.push({ label: protectedPerson ? `Acte de mariage du conjoint ${index === 0 ? 'A' : 'B'}` : 'Acte de mariage', from: s.place, to, result });
      const recognition = { FR: sources.fr, JP: sources.jp, BR: sources.br, DE: sources.de }[to as 'FR' | 'JP' | 'BR' | 'DE'];
      steps.push({ id: key, phase: 3, title: protectedPerson ? `Faire mettre à jour l’état civil protégé · ${country(to)}` : `${to === 'FR' ? 'Demander la transcription' : to === 'JP' || to === 'BR' ? 'Déclarer le mariage' : 'Vérifier la reconnaissance'} · ${country(to)}`, description: ofpra ? 'Consultez la démarche Ofpra correspondant au lieu de célébration et à l’état de votre dossier.' : 'Vérifiez la procédure de reconnaissance, les traductions acceptées et les pièces complémentaires.', authority: ofpra ? 'Ofpra' : protectedPerson ? 'Office de protection' : to === 'FR' ? 'Service français de l’état civil compétent' : `Autorité d’état civil · ${country(to)}`, source: ofpra ? sources.ofpra : !protectedPerson ? recognition : undefined, documents: [{ label: `Acte de mariage · ${country(s.place)}`, auth: result.auth }] });
    }
    if (!index && s.place !== s.residence) alerts.push(`Vérifiez également l’usage de l’acte dans votre pays de résidence (${country(s.residence)}).`);
  });
  return { steps, tours, alerts, blocked };
}

export function dateIso(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function shiftDate(value: string, months: number, days: number) {
  const d = new Date(value);
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const last = new Date(d);
  last.setUTCMonth(last.getUTCMonth() + 1, 0);
  d.setUTCDate(Math.min(day, last.getUTCDate()) + days);
  return d.toISOString().slice(0, 10);
}
