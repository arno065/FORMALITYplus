import { useState } from 'react';
import { Image, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { countries, country, flag } from '../src/rules';
import { useDossier } from '../src/state';
import { Badge, Button, Card, Choices, Icon, Mark, Page, Row, Stack, Sub, T, Title, color, styles } from '../src/ui';
import { Ceremony, Nationalities, PersonOptions, Places } from '../src/forms';

export default function Configurator() {
  const [advanced, setAdvanced] = useState(false);
  const [side, setSide] = useState<'a' | 'b'>('a');
  const { width } = useWindowDimensions();
  const { scenario: s } = useDossier();
  const router = useRouter();
  const wide = width >= 1080;
  return <Page>
    <View style={[home.hero, { padding: width >= 730 ? 32 : 20 }]}>
      <Image source={require('../assets/atlas.png')} resizeMode="cover" style={[home.atlas, { opacity: width >= 730 ? 0.77 : 0.30 }]} accessibilityIgnoresInvertColors accessible={false} />
      <View style={{ gap: 13, maxWidth: 560 }}>
        <Row><Icon name="globe" tint={color.cyan} size={14} /><T style={home.eyebrow}>MARIAGE INTERNATIONAL</T></Row>
        <T accessibilityRole="header" style={[home.heading, width < 730 && { fontSize: 36, lineHeight: 40 }]}>Vos démarches,{'\n'}<T style={[home.heading, { color: color.cyan }, width < 730 && { fontSize: 36, lineHeight: 40 }]}>sans frontières.</T></T>
        <Sub>Préparez votre mariage international, anticipez les pièces à fournir et retrouvez les textes utiles pour votre dossier.</Sub>
        <Button label="Démarrer l’assistant guidé" icon="arrow-up-right" onPress={() => router.navigate('/wizard')} />
      </View>
    </View>
    <View style={{ gap: 16, flexDirection: wide ? 'row' : 'column', alignItems: 'stretch' }}>
      <View style={{ flex: wide ? 2.15 : undefined, minWidth: 0 }}>
        <Card>
          <Row><Mark icon="sliders" /><View style={{ flex: 1 }}><Title>Configurer votre dossier</Title><Sub>Renseignez les nationalités, le lieu du mariage et la résidence.</Sub></View></Row>
          <Nationalities /><Places />
          <View style={home.divider} />
          <Pressable accessibilityRole="button" aria-expanded={advanced} accessibilityState={{ expanded: advanced }} onPress={() => setAdvanced(!advanced)} style={home.advanced}>
            <Icon name="settings" size={16} /><View style={{ flex: 1 }}><T style={{ fontWeight: '700' }}>Situations particulières</T><T style={styles.code}>Double nationalité, divorce, protection internationale…</T></View><Icon name={advanced ? 'chevron-up' : 'chevron-down'} />
          </Pressable>
          {advanced && <Stack><Choices label="Conjoint" value={side} choices={{ a: 'Conjoint A', b: 'Conjoint B' }} onChange={setSide} /><PersonOptions side={side} /><Ceremony /></Stack>}
          <View style={[styles.row, { flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }]}>
            <Row><Icon name="lock" size={13} /><T style={styles.code}>Enregistrement sur cet appareil</T></Row>
            <Button label="Générer ma feuille de route" primary icon="arrow-right" onPress={() => router.navigate('/roadmap')} />
          </View>
        </Card>
      </View>
      <View style={{ flex: wide ? 1 : undefined, minWidth: 0 }}>
        <Stack>
          <Card>
            <Row><Icon name="map" tint={color.cyan} /><Title>Votre scénario</Title></Row>
            {[['Conjoint A', s.a.nationality], ['Conjoint B', s.b.nationality], ['Célébration', s.place], ['Résidence', s.residence]].map(([label, code]) => <View key={label} style={home.summary}><T style={styles.code}>{label}</T><T style={{ fontSize: 13, fontWeight: '700' }}>{flag(code)}  {country(code)}</T></View>)}
          </Card>
          <Card><Row><Icon name="activity" tint={color.cyan} /><Title>Vous hésitez sur le lieu ?</Title></Row><Sub>Comparez les formalités pour trois lieux de célébration.</Sub><Button label="Comparer les options" icon="arrow-right" onPress={() => router.navigate('/comparator')} /></Card>
        </Stack>
      </View>
    </View>
    <View style={home.footer}><Row><Icon name="globe" tint={color.cyan} size={15} /><T style={{ fontWeight: '700' }}>Référentiel international</T></Row><Badge text={`${countries.length} pays et territoires ISO`} /><View style={{ flex: 1 }} /><Button label="Consulter les sources" icon="external-link" onPress={() => router.navigate('/sources')} /></View>
  </Page>;
}
const home = StyleSheet.create({
  hero: { minHeight: 263, borderRadius: 17, borderWidth: 1, borderColor: '#243a44', backgroundColor: '#0b1118', overflow: 'hidden', justifyContent: 'center' },
  atlas: { width: '74%', height: '100%', position: 'absolute', right: 0, top: 0 },
  eyebrow: { color: color.cyan, fontWeight: '800', letterSpacing: 1.8, fontSize: 10 },
  heading: { color: color.text, fontSize: 50, lineHeight: 55, fontWeight: '900', letterSpacing: -2.6, maxWidth: 520 },
  divider: { height: 1, backgroundColor: color.border },
  advanced: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6 },
  summary: { minHeight: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  footer: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, padding: 9 },
});
