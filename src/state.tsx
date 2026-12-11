import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { initial, type Scenario } from './rules';
import { read, store } from './storage';

type Dossier = { scenario: Scenario; completed: string[] };
type State = Dossier & { update: (patch: Partial<Scenario>) => void; toggle: (id: string) => void; storageError: boolean };
const Context = createContext<State | undefined>(undefined);

export function DossierProvider({ children }: PropsWithChildren) {
  const [dossier, setDossier] = useState<Dossier>({ scenario: initial, completed: [] });
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const queued = useRef(Promise.resolve());
  useEffect(() => {
    let present = true;
    read('current').then(saved => {
      if (present && saved) setDossier(JSON.parse(saved) as Dossier);
    }).catch(() => { if (present) setStorageError(true); }).finally(() => { if (present) setLoaded(true); });
    return () => { present = false; };
  }, []);
  useEffect(() => {
    if (!loaded || storageError) return;
    queued.current = queued.current.then(() => store('current', JSON.stringify(dossier))).catch(() => setStorageError(true));
  }, [dossier, loaded, storageError]);
  const update = (patch: Partial<Scenario>) => setDossier(previous => {
    const scenario = { ...previous.scenario, ...patch };
    const { date: _oldDate, weddingDate: _oldWedding, ...oldRules } = previous.scenario;
    const { date: _newDate, weddingDate: _newWedding, ...newRules } = scenario;
    return { scenario, completed: JSON.stringify(oldRules) === JSON.stringify(newRules) ? previous.completed : [] };
  });
  const toggle = (id: string) => setDossier(previous => ({ ...previous, completed: previous.completed.includes(id) ? previous.completed.filter(step => step !== id) : [...previous.completed, id] }));
  return loaded ? <Context.Provider value={{ ...dossier, update, toggle, storageError }}>{children}</Context.Provider> : null;
}

export function useDossier() {
  const state = useContext(Context);
  if (!state) throw new Error('DossierProvider est requis');
  return state;
}
