export async function read(key: string) {
  return globalThis.localStorage?.getItem(key) ?? null;
}
export async function store(key: string, value: string) {
  globalThis.localStorage?.setItem(key, value);
}
