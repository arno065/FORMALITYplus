import { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { country, flag, roadmap, sources } from '../src/rules';
import { useDossier } from '../src/state';
import { Badge, Button, Card, Columns, CountryField, Page, PageHeading, SourceLink, Sub, T, Title, color } from '../src/ui';

export default function Comparator() {
  const { scenario, update } = useDossier();
  const [alternatives, choose] = useState([scenario.a.nationality, scenario.b.nationality, 'DK']);
  const router = useRouter();
  return <Page>
    <PageHeading icon="columns" title="Comparer les lieux" description="Comparez trois pays pour les mêmes conjoints et le même pays de résidence." />
    <Card><Columns>{alternatives.map((code, index) => <CountryField key={index} label={`Option ${index + 1}`} value={code} onChange={place => choose(previous => previous.map((entry, pos) => pos === index ? place : entry))} />)}</Columns></Card>
    <Columns>{alternatives.map((place, index) => {
      const plan = roadmap({ ...scenario, place });
      const counts = plan.tours.reduce((totals, route) => ({ ...totals, [route.result.auth]: (totals[route.result.auth] ?? 0) + 1 }), {} as Record<string, number>);
      return <View style={{ flex: 1, minWidth: 0 }} key={index}><Card>
        <Title>{flag(place)}  {country(place)}</Title>
        {place === scenario.place && <Badge text="Lieu sélectionné" />}
        {plan.blocked && <T style={{ color: color.amber }}>Cérémonie choisie incompatible</T>}
        <T>{plan.steps.length} démarches à examiner</T>
        <T>{counts.Apostille ?? 0} trajets avec apostille</T>
        <T>{(counts['Légalisation possible'] ?? 0) + (counts['À confirmer'] ?? 0)} trajets à confirmer</T>
        <Sub>{place === 'DK' ? 'Séjour légal requis. Le délai de l’agence concerne le certificat de situation matrimoniale.' : place === 'FR' ? 'Vérifiez le lien avec la commune de célébration.' : 'Conditions de résidence à confirmer.'}</Sub>
        {place === 'PT' && <T>120 € · mariage au registre civil</T>}
        {place === 'PT' && <Sub>Célébration dans les six mois qui suivent l’autorisation du registre civil.</Sub>}
        {place === 'DK' && <T>2 100 DKK · certificat de situation matrimoniale</T>}
        {place === 'DK' && <Sub>Délai indicatif de 5 jours ouvrés pour le certificat si le dossier est complet et recevable.</Sub>}
        <Sub>Budget total, délai de bout en bout et traductions à confirmer pour votre dossier.</Sub>
        {place === 'DK' && <><SourceLink source={sources.dkFee} /><SourceLink source={sources.dkTime} /></>}
        {place === 'PT' && <SourceLink source={sources.pt} />}
        {place === 'FR' && <SourceLink source={sources.localFR} />}
        <Button label="Utiliser ce lieu" icon="arrow-right" disabled={plan.blocked} onPress={() => { update({ place }); router.navigate('/roadmap'); }} />
      </Card></View>;
    })}</Columns>
  </Page>;
}
