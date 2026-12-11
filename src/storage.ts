import { openDatabaseAsync } from 'expo-sqlite';

let database: ReturnType<typeof openDatabaseAsync> | undefined;
function open() {
  database ??= openDatabaseAsync('formality-plus.db').then(async db => {
    await db.execAsync('CREATE TABLE IF NOT EXISTS dossier (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
    return db;
  });
  return database;
}
export async function read(key: string) {
  const db = await open();
  return (await db.getFirstAsync<{ value: string }>('SELECT value FROM dossier WHERE key = ?', key))?.value ?? null;
}
export async function store(key: string, value: string) {
  const db = await open();
  await db.runAsync('INSERT INTO dossier (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value', key, value);
}
