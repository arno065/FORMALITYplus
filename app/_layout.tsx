import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DossierProvider } from '../src/state';
import { Shell, color } from '../src/ui';

export default function Layout() {
  return <SafeAreaProvider><SafeAreaView style={{ flex: 1, backgroundColor: color.bg }}><StatusBar style="light" /><DossierProvider><Shell><Slot /></Shell></DossierProvider></SafeAreaView></SafeAreaProvider>;
}
