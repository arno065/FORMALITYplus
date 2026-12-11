import { country, roadmap, sources } from '../src/rules';
import { useDossier } from '../src/state';
import { Badge, Card, Page, PageHeading, SourceLink, Sub, Title } from '../src/ui';

export default function Counter() {
  const { scenario } = useDossier();
  const plan = roadmap(scenario);
  return <Page>
    <PageHeading icon="shield" title="Mode guichet" description="Présentez les références officielles correspondant aux trajets de vos actes." />
    {plan.blocked && <Card><Title>Présence requise</Title><Sub>{plan.alerts[0]}</Sub><SourceLink source={sources.proxy} /></Card>}
    {plan.tours.map(route => <Card key={`${route.label}-${route.from}-${route.to}`}>
      <Badge auth={route.result.auth} />
      <Title>{country(route.from)} → {country(route.to)}</Title>
      <Sub>{route.label} · {route.result.note}</Sub>
      {route.result.source && <SourceLink source={route.result.source} />}
    </Card>)}
    {plan.tours.length === 0 && <Sub>Aucun trajet d’authentification identifié pour ce dossier.</Sub>}
  </Page>;
}
