import { TextInput, View } from 'react-native';
import { color, Choices, Columns, CountryField, Label, Stack, styles, Toggle } from './ui';
import { type Person, type Scenario } from './rules';
import { useDossier } from './state';

export function PersonOptions({ side }: { side: 'a' | 'b' }) {
  const { scenario, update } = useDossier();
  const person = scenario[side];
  const set = (patch: Partial<Person>) => update({ [side]: { ...person, ...patch } });
  return <Stack>
    <CountryField label="Autre nationalité" value={person.other} optional onChange={other => set({ other })} />
    <Choices label="Situation matrimoniale" value={person.history} choices={{ single: 'Jamais marié(e)', divorced: 'Divorcé(e)', widowed: 'Veuf / veuve' }} onChange={history => set({ history })} />
    {person.history === 'divorced' && <CountryField label="Pays du jugement de divorce" value={person.divorceCountry} optional onChange={divorceCountry => set({ divorceCountry })} />}
    <Choices label="Protection internationale" value={person.protection} choices={{ none: 'Aucune', refugee: 'Réfugié(e)', stateless: 'Apatride', subsidiary: 'Protection subsidiaire' }} onChange={protection => set({ protection })} />
    <Toggle label="Acte de naissance introuvable" checked={person.birthMissing} onPress={() => set({ birthMissing: !person.birthMissing })} />
    {!person.birthMissing && person.protection === 'none' && <CountryField label="Pays émetteur de l’acte de naissance (si différent)" value={person.birthIssuer ?? ''} optional onChange={birthIssuer => set({ birthIssuer })} />}
    <Toggle label="Écart de nom ou alphabet non latin" checked={person.nonLatin} onPress={() => set({ nonLatin: !person.nonLatin })} />
  </Stack>;
}
export function Nationalities() {
  const { scenario, update } = useDossier();
  return <Columns>
    <CountryField icon="user" label="Nationalité du conjoint A" value={scenario.a.nationality} onChange={nationality => update({ a: { ...scenario.a, nationality } })} />
    <CountryField icon="user" label="Nationalité du conjoint B" value={scenario.b.nationality} onChange={nationality => update({ b: { ...scenario.b, nationality } })} />
  </Columns>;
}
export function Places() {
  const { scenario, update } = useDossier();
  return <Columns>
    <CountryField icon="map-pin" label="Pays de célébration" value={scenario.place} onChange={place => update({ place })} />
    <CountryField icon="home" label="Pays de résidence" value={scenario.residence} onChange={residence => update({ residence })} />
  </Columns>;
}
export function Ceremony() {
  const { scenario, update } = useDossier();
  return <Choices<Scenario['ceremony']> label="Type de cérémonie" value={scenario.ceremony} choices={{ civil: 'Mariage civil', proxy: 'Par procuration', religious: 'Religieux à effet civil' }} onChange={ceremony => update({ ceremony })} />;
}
export function DateField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <View style={{ gap: 7 }}><Label>{label}</Label><TextInput accessibilityLabel={label} value={value} onChangeText={onChange} autoCorrect={false} maxLength={10} placeholder="AAAA-MM-JJ" placeholderTextColor={color.muted} style={styles.field} /></View>;
}
