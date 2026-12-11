import { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ceremony, Nationalities, PersonOptions, Places } from '../src/forms';
import { Button, Card, Page, PageHeading, Sub, Title, color, styles } from '../src/ui';

const prompts = ['Quelles sont vos nationalités ?', 'Où souhaitez-vous vous marier ?', 'Quelle est la situation du conjoint A ?', 'Quelle est la situation du conjoint B ?'];
export default function Wizard() {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const content = [<Nationalities />, <><Places /><Ceremony /></>, <PersonOptions side="a" />, <PersonOptions side="b" />];
  return <Page>
    <PageHeading icon="compass" title="Assistant guidé" description="Quelques questions pour préparer une feuille de route adaptée à votre situation." />
    <Card>
      <Sub>Étape {step + 1} sur {prompts.length}</Sub>
      <View style={{ flexDirection: 'row', gap: 5 }}>{prompts.map((prompt, index) => <View key={prompt} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: index <= step ? color.cyan : color.border }} />)}</View>
      <Title>{prompts[step]}</Title>
      {content[step]}
      <View style={[styles.row, { justifyContent: 'space-between', flexWrap: 'wrap' }]}>
        <Button label="Retour" icon="arrow-left" onPress={() => step === 0 ? router.navigate('/') : setStep(step - 1)} />
        <Button primary label={step === prompts.length - 1 ? 'Voir ma feuille de route' : 'Continuer'} icon="arrow-right" onPress={() => step === prompts.length - 1 ? router.navigate('/roadmap') : setStep(step + 1)} />
      </View>
    </Card>
  </Page>;
}
