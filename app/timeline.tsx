import { useState } from 'react';
import { View } from 'react-native';
import { DateField } from '../src/forms';
import { dateIso, roadmap, shiftDate } from '../src/rules';
import { useDossier } from '../src/state';
import { Badge, Card, Columns, Page, PageHeading, Sub, T, Title, color } from '../src/ui';

const shortDate = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' });
export default function Timeline() {
  const { scenario, update } = useDossier();
  const [issued, setIssued] = useState<Record<string, string>>({});
  const docs = roadmap(scenario).steps.filter(step => step.phase === 1).flatMap(step => step.documents.filter(doc => doc.months).map(doc => ({ ...doc, key: `${step.id}-${doc.label}`, title: step.title })));
  const valid = dateIso(scenario.date);
  const today = new Date().toISOString().slice(0, 10);
  return <Page>
    <PageHeading icon="calendar" title="Rétro-planning" description="Calculez les fenêtres de préparation à partir de la date où les actes seront présentés." />
    <Card>
      <DateField label="Date prévue de la cérémonie (facultative)" value={scenario.weddingDate ?? ''} onChange={weddingDate => update({ weddingDate })} />
      {scenario.weddingDate && !dateIso(scenario.weddingDate) ? <T style={{ color: color.amber }}>Saisissez une date de cérémonie valide.</T> : null}
      {valid && scenario.weddingDate && dateIso(scenario.weddingDate) && scenario.weddingDate < scenario.date ? <T style={{ color: color.amber }}>La cérémonie est prévue avant le dépôt.</T> : null}
      <DateField label="Date prévue de dépôt du dossier" value={scenario.date} onChange={date => update({ date })} />
      {scenario.date && !valid ? <T style={{ color: color.amber }}>Saisissez une date valide au format AAAA-MM-JJ.</T> : null}
      {valid && scenario.date < today && <T style={{ color: color.amber }}>La date de dépôt est déjà passée.</T>}
      <Sub>Les marges servent à planifier les démarches. Les délais réels de délivrance et d’authentification dépendent de l’autorité.</Sub>
    </Card>
    {!valid ? <Sub>Renseignez la date de dépôt pour calculer les fenêtres disponibles.</Sub> : docs.length === 0 ? <Sub>Aucune durée de validité documentée pour les actes de ce scénario.</Sub> : <Columns>{docs.map(doc => {
      const months = doc.months ?? 0;
      const start = shiftDate(scenario.date, -months, 1);
      const end = shiftDate(scenario.date, 0, doc.auth === 'Exemption' ? -14 : -35);
      const value = issued[doc.key] ?? '';
      const expiry = dateIso(value) ? shiftDate(value, months, 0) : '';
      const warning = expiry && expiry <= scenario.date;
      return <View key={doc.key} style={{ flex: 1, minWidth: 0 }}><Card>
        <Title>{doc.title}</Title><Sub>{doc.label}</Sub><Badge text={`Moins de ${months} mois au dépôt`} />
        <T>Fenêtre indicative d’obtention</T>
        <Sub>{start <= end ? `Du ${shortDate(start)} au ${shortDate(end)}.` : 'La marge estimée dépasse la fenêtre de validité.'}</Sub>
        {end < today && <T style={{ color: color.amber }}>La date cible d’obtention est passée.</T>}
        <DateField label="Date d’émission de l’acte" value={value} onChange={date => setIssued(previous => ({ ...previous, [doc.key]: date }))} />
        {value && !expiry ? <T style={{ color: color.amber }}>Date d’émission invalide.</T> : null}
        {expiry ? <T style={{ color: warning || value > scenario.date ? color.amber : color.green }}>{warning ? 'Acte trop ancien lors du dépôt.' : value > scenario.date ? 'Acte émis après la date de dépôt.' : `Date limite indicative · ${shortDate(expiry)}`}</T> : null}
      </Card></View>;
    })}</Columns>}
  </Page>;
}
