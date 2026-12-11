import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { checkedAt, country, flag, roadmap } from '../src/rules';
import { useDossier } from '../src/state';
import { Badge, Button, Card, Icon, Page, PageHeading, Row, SourceLink, Stack, Sub, T, Title, Toggle, color, styles } from '../src/ui';

const phases = ['Préparatifs', 'Célébration', 'Reconnaissance et état civil'];
export default function Roadmap() {
  const { scenario, completed, toggle } = useDossier();
  const plan = roadmap(scenario);
  const router = useRouter();
  const done = plan.steps.filter(step => completed.includes(step.id)).length;
  return <Page>
    <PageHeading icon="list" title="Feuille de route" description={`${flag(scenario.place)}  Célébration · ${country(scenario.place)}`} />
    <Card>
      <Row><Icon name="check-circle" tint={color.cyan} /><Title>Progression du dossier</Title></Row>
      <Sub>{done} sur {plan.steps.length} démarches terminées</Sub>
      <View style={{ height: 5, borderRadius: 3, backgroundColor: color.border }}><View style={{ height: 5, borderRadius: 3, width: `${100 * done / plan.steps.length}%`, backgroundColor: color.cyan }} /></View>
      <View style={[styles.row, { flexWrap: 'wrap' }]}><Button label="Voir le rétro-planning" icon="calendar" onPress={() => router.navigate('/timeline')} /><Button label="Ouvrir le mode guichet" icon="shield" onPress={() => router.navigate('/counter-mode')} /></View>
    </Card>
    {plan.alerts.length > 0 && <Card>
      <Row><Icon name="alert-triangle" tint={color.amber} /><Title>{plan.blocked ? 'Projet à revoir' : 'Points à vérifier'}</Title></Row>
      {plan.alerts.map(alert => <Sub key={alert}>{alert}</Sub>)}
    </Card>}
    {phases.map((label, index) => <Stack key={label}>
      <Title>{label}</Title>
      {plan.steps.filter(step => step.phase === index + 1).map(step => <Card key={step.id}>
        <Toggle label={step.title} checked={completed.includes(step.id)} onPress={() => toggle(step.id)} />
        <T style={{ color: color.cyan, fontWeight: '700', fontSize: 13 }}>{step.authority}</T>
        <Sub>{step.description}</Sub>
        {step.documents.map(document => <View key={document.label} style={{ gap: 4 }}><View style={[styles.row, { flexWrap: 'wrap' }]}><Icon name="file-text" size={14} /><T>{document.label}</T>{document.auth && <Badge auth={document.auth} />}</View>{document.note && <Sub>{document.note}</Sub>}</View>)}
        {step.source ? <View><SourceLink source={step.source} /><T style={styles.code}>Source consultée le {checkedAt}</T></View> : <T style={{ color: color.amber, fontSize: 12 }}>Procédure locale à confirmer</T>}
      </Card>)}
      {!plan.steps.some(step => step.phase === index + 1) && <Sub>Aucune démarche transfrontalière identifiée à cette étape.</Sub>}
    </Stack>)}
  </Page>;
}
