import { useState, type PropsWithChildren, type ReactNode } from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions, type TextProps } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { usePathname, useRouter, type Href } from 'expo-router';
import { countries, country, flag, type Auth, type Source } from './rules';
import { useDossier } from './state';

export const color = { bg: '#090c10', side: '#0c1117', card: '#10161e', input: '#0b1118', border: '#25303d', text: '#edf3fa', muted: '#9aaabd', cyan: '#66e5e3', green: '#54dfaa', amber: '#f1bf70' };
type IconName = keyof typeof Feather.glyphMap;
export const Icon = ({ name, size = 17, tint = color.muted }: { name: IconName; size?: number; tint?: string }) => <Feather name={name} size={size} color={tint} />;
export const T = ({ style, ...props }: TextProps) => <Text style={[styles.text, style]} {...props} />;
export const Sub = ({ children }: PropsWithChildren) => <T style={styles.sub}>{children}</T>;
export const Title = ({ children }: PropsWithChildren) => <T accessibilityRole="header" style={styles.title}>{children}</T>;
export const Label = ({ children }: PropsWithChildren) => <T style={styles.label}>{children}</T>;
export const Card = ({ children }: PropsWithChildren) => <View style={styles.card}>{children}</View>;
export const Row = ({ children }: PropsWithChildren) => <View style={styles.row}>{children}</View>;
export const Stack = ({ children }: PropsWithChildren) => <View style={{ gap: 14 }}>{children}</View>;
export const Columns = ({ children }: PropsWithChildren) => {
  const { width } = useWindowDimensions();
  return <View style={{ flexDirection: width >= 680 ? 'row' : 'column', gap: 14 }}>{children}</View>;
};
export const Mark = ({ icon }: { icon: IconName }) => <View style={styles.mark}><Icon name={icon} tint={color.cyan} size={19} /></View>;
export function Button({ label, onPress, icon, primary = false, disabled = false }: { label: string; onPress: () => void; icon?: IconName; primary?: boolean; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, primary && styles.primary, pressed && { opacity: 0.83 }, disabled && { opacity: 0.45 }]}>
    <T style={{ fontWeight: '700', color: primary ? '#07191d' : color.text }}>{label}</T>{icon && <Icon name={icon} tint={primary ? '#07191d' : color.cyan} />}
  </Pressable>;
}
export function Badge({ text, auth }: { text?: string; auth?: Auth }) {
  const tint = auth === 'Exemption' ? color.green : auth === 'Apostille' || !auth ? color.cyan : color.amber;
  return <View style={[styles.badge, { borderColor: tint + '36', backgroundColor: tint + '12' }]}><T style={{ fontSize: 11, fontWeight: '700', color: tint }}>{text ?? auth}</T></View>;
}
export function SourceLink({ source }: { source: Source }) {
  return <Pressable accessibilityRole="link" onPress={() => { void Linking.openURL(source.url); }} style={{ flexDirection: 'row', gap: 7, alignItems: 'center', alignSelf: 'flex-start', paddingVertical: 5 }}>
    <T style={{ color: color.cyan, fontWeight: '600', fontSize: 13 }}>{source.name}</T><Icon name="external-link" tint={color.cyan} size={13} />
  </Pressable>;
}
const clean = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function CountryField({ label, value, onChange, icon, optional = false }: { label: string; value: string; onChange: (value: string) => void; icon?: IconName; optional?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const options = countries.filter(item => clean(`${item.name} ${item.code}`).includes(clean(query.trim())));
  const select = (code: string) => { onChange(code); setOpen(false); };
  return <View style={{ flex: 1, minWidth: 0, gap: 8 }}>
    <View style={styles.row}>{icon && <Icon name={icon} size={14} />}<Label>{label}</Label></View>
    <Pressable accessibilityRole="button" accessibilityLabel={`${label} · ${value ? country(value) : 'Choisir un pays'}`} onPress={() => { setQuery(''); setOpen(true); }} style={styles.field}>
      <T numberOfLines={1} style={{ flex: 1, fontWeight: '600' }}>{value ? `${flag(value)}   ${country(value)}` : 'Choisir un pays'}</T>
      {value ? <T style={styles.code}>{value}</T> : null}<Icon name="chevron-down" size={15} />
    </Pressable>
    <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
      <View style={styles.scrim}>
        <View accessibilityViewIsModal style={styles.modal}>
          <View style={styles.row}><View style={{ flex: 1 }}><Title>{label}</Title></View><Button label="Fermer" onPress={() => setOpen(false)} /></View>
          <TextInput autoFocus accessibilityLabel="Rechercher un pays" value={query} onChangeText={setQuery} placeholder="Rechercher un pays ou un code ISO" placeholderTextColor={color.muted} style={styles.field} />
          <ScrollView keyboardShouldPersistTaps="handled" style={{ maxHeight: 360 }} keyboardDismissMode="on-drag">
            {optional && <Button label="Effacer la sélection" onPress={() => select('')} />}
            {options.length === 0 && <Sub>Aucun pays trouvé.</Sub>}
            {options.map(item => <Pressable accessibilityRole="button" key={item.code} onPress={() => select(item.code)} style={({ pressed }) => [styles.option, pressed && { backgroundColor: color.card }]}>
              <T style={{ flex: 1 }}>{flag(item.code)}   {item.name}</T><T style={styles.code}>{item.code}</T>
            </Pressable>)}
          </ScrollView>
        </View>
      </View>
    </Modal>
  </View>;
}
export function Toggle({ label, checked, onPress }: { label: string; checked: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="checkbox" aria-checked={checked} accessibilityState={{ checked }} onPress={onPress} style={styles.row}>
    <View style={[styles.check, checked && { backgroundColor: color.cyan, borderColor: color.cyan }]}>{checked && <Icon name="check" size={15} tint={color.bg} />}</View><T style={{ flex: 1 }}>{label}</T>
  </Pressable>;
}
export function Choices<K extends string>({ label, value, choices, onChange }: { label: string; value: K; choices: Record<K, string>; onChange: (value: K) => void }) {
  return <View style={{ gap: 8 }}><Label>{label}</Label><View style={[styles.row, { flexWrap: 'wrap' }]}>
    {(Object.keys(choices) as K[]).map(key => <Pressable key={key} accessibilityRole="radio" aria-checked={key === value} accessibilityState={{ checked: key === value }} onPress={() => onChange(key)} style={[styles.choice, key === value && styles.selected]}><T style={{ color: key === value ? color.cyan : color.muted }}>{choices[key]}</T></Pressable>)}
  </View></View>;
}
const links: { href: Href; name: string; icon: IconName }[] = [
  { href: '/', name: 'Configurateur', icon: 'sliders' }, { href: '/wizard', name: 'Assistant guidé', icon: 'compass' },
  { href: '/roadmap', name: 'Feuille de route', icon: 'list' }, { href: '/comparator', name: 'Comparateur', icon: 'columns' },
  { href: '/timeline', name: 'Rétro-planning', icon: 'calendar' }, { href: '/counter-mode', name: 'Mode guichet', icon: 'shield' },
  { href: '/sources', name: 'Sources officielles', icon: 'book-open' },
];
function Nav({ horizontal = false }: { horizontal?: boolean }) {
  const path = usePathname();
  const router = useRouter();
  const nav = links.map(link => <Pressable key={link.name} accessibilityRole="link" accessibilityState={{ selected: path === link.href }} onPress={() => router.navigate(link.href)} style={({ pressed }) => [styles.navItem, (pressed || path === link.href) && styles.selected]}>
    <Icon name={link.icon} tint={path === link.href ? color.cyan : color.muted} /><T style={{ color: path === link.href ? color.cyan : color.muted, fontWeight: '600', fontSize: 13 }}>{link.name}</T>
  </Pressable>);
  return horizontal ? <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, paddingHorizontal: 15, paddingBottom: 8 }}>{nav}</ScrollView> : <View style={{ gap: 5 }}>{nav}</View>;
}
function Brand() {
  return <Row><View style={styles.logo}><Icon name="globe" tint="#06181b" size={22} /></View><View><T style={{ fontSize: 20, fontWeight: '900', letterSpacing: 0.2 }}>FORMALITY<T style={{ color: color.cyan, fontSize: 20 }}>+</T></T><T style={{ color: color.muted, fontSize: 10, letterSpacing: 1.2 }}>MARIAGE INTERNATIONAL</T></View></Row>;
}
export function Shell({ children }: { children: ReactNode }) {
  const { width } = useWindowDimensions();
  const desktop = width >= 900;
  const path = usePathname();
  const { storageError } = useDossier();
  return <View style={[styles.shell, { flexDirection: desktop ? 'row' : 'column' }]}>
    {desktop ? <View style={styles.sidebar}>
      <Brand />
      <View style={{ gap: 12, marginTop: 40 }}><T style={styles.overline}>ESPACE DE TRAVAIL</T><Nav /></View>
      <View style={{ flex: 1 }} />
      <View style={styles.privacy}><Row><Icon name="lock" size={14} tint={color.green} /><T style={{ fontWeight: '700', fontSize: 12 }}>Données locales</T></Row><T style={{ fontSize: 11, color: color.muted, lineHeight: 17 }}>Votre dossier reste sur cet appareil.</T></View>
    </View> : <View style={styles.mobileHeader}><View style={{ padding: 14 }}><Brand /></View><Nav horizontal /></View>}
    <View style={{ flex: 1, minWidth: 0 }}>
      {desktop && <View style={styles.topbar}><Row><Icon name="grid" size={14} /><Sub>Espace de travail</Sub><Icon name="chevron-right" size={13} /><T style={{ fontSize: 13 }}>{links.find(link => link.href === path)?.name ?? 'Dossier'}</T></Row><Row><View style={styles.dot} /><T style={{ color: color.muted, fontSize: 12 }}>Dossier local</T></Row></View>}
      {storageError && <View style={{ padding: 10 }}><T style={{ color: color.amber }}>Sauvegarde locale indisponible sur cet appareil.</T></View>}
      {children}
    </View>
  </View>;
}
export function Page({ children }: PropsWithChildren) {
  const { width } = useWindowDimensions();
  return <ScrollView keyboardShouldPersistTaps="handled" style={{ flex: 1 }} contentContainerStyle={{ padding: width >= 900 ? 34 : 16, paddingBottom: 36 }}>
    <View style={{ width: '100%', maxWidth: 1230, alignSelf: 'center', gap: 22 }}>{children}</View>
  </ScrollView>;
}
export function PageHeading({ icon, title, description }: { icon: IconName; title: string; description: string }) {
  return <Stack><Mark icon={icon} /><T accessibilityRole="header" style={{ fontSize: 36, lineHeight: 42, fontWeight: '800', letterSpacing: -1.2 }}>{title}</T><Sub>{description}</Sub></Stack>;
}
export const styles = StyleSheet.create({
  text: { color: color.text, fontSize: 14, fontFamily: 'System' }, sub: { color: color.muted, fontSize: 14, lineHeight: 22 },
  title: { fontSize: 20, fontWeight: '800', letterSpacing: -0.3 }, label: { fontSize: 13, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 }, shell: { flex: 1, backgroundColor: color.bg },
  card: { backgroundColor: color.card, borderRadius: 16, borderColor: color.border, borderWidth: 1, padding: 23, gap: 17 },
  button: { minHeight: 42, paddingHorizontal: 14, paddingVertical: 9, flexDirection: 'row', gap: 9, justifyContent: 'center', alignItems: 'center', borderRadius: 8, borderWidth: 1, borderColor: color.border, alignSelf: 'flex-start', backgroundColor: color.input },
  primary: { backgroundColor: color.cyan, borderColor: color.cyan }, badge: { alignSelf: 'flex-start', borderWidth: 1, borderRadius: 20, paddingHorizontal: 9, paddingVertical: 4 },
  mark: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#14282d', borderColor: '#25454b', borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  field: { minHeight: 49, borderRadius: 9, borderWidth: 1, borderColor: color.border, backgroundColor: color.input, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 9, color: color.text, fontSize: 14 },
  code: { color: color.muted, fontSize: 11, fontWeight: '600' }, scrim: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000a', padding: 18 },
  modal: { width: '100%', maxWidth: 520, gap: 12, padding: 20, backgroundColor: color.side, borderWidth: 1, borderColor: color.border, borderRadius: 15 },
  option: { minHeight: 41, flexDirection: 'row', gap: 8, alignItems: 'center', paddingHorizontal: 10, borderBottomWidth: 1, borderColor: color.border },
  check: { width: 21, height: 21, borderRadius: 5, borderColor: '#60758a', borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  choice: { backgroundColor: color.input, paddingHorizontal: 10, paddingVertical: 8, borderWidth: 1, borderColor: color.border, borderRadius: 8 },
  logo: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: color.cyan },
  sidebar: { width: 224, backgroundColor: color.side, borderRightWidth: 1, borderColor: color.border, padding: 18, paddingTop: 24 },
  overline: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2, color: color.muted, paddingLeft: 9 },
  navItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 10, minHeight: 41, borderRadius: 8, borderWidth: 1, borderColor: 'transparent' },
  selected: { backgroundColor: '#143038', borderColor: '#24505a' },
  privacy: { backgroundColor: '#111921', borderRadius: 10, borderWidth: 1, borderColor: color.border, padding: 11, gap: 5 },
  dot: { width: 7, height: 7, backgroundColor: color.green, borderRadius: 8 },
  topbar: { minHeight: 59, paddingHorizontal: 34, borderBottomWidth: 1, borderColor: color.border, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: color.side },
  mobileHeader: { backgroundColor: color.side, borderBottomWidth: 1, borderColor: color.border },
});
