import * as FileSystem from "expo-file-system/legacy";

const MAX_ENTRIES = 20;
const MAX_ENTRY_BYTES = 300_000;
const INDEX_FILE = "aventra-public-cache-index.json";
let writeQueue: Promise<unknown> = Promise.resolve();

type CacheIndex = { keys: string[] };
type CacheEntry<T> = { saved_at: number; value: T };

function folder(): string | null {
  return FileSystem.documentDirectory ? `${FileSystem.documentDirectory}aventra-public-cache/` : null;
}

function keyFor(key: string): string {
  let hash = 2166136261;
  for (let index = 0; index < key.length; index += 1) {
    hash ^= key.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

async function readIndex(directory: string): Promise<CacheIndex> {
  const path = `${directory}${INDEX_FILE}`;
  try {
    const info = await FileSystem.getInfoAsync(path);
    if (!info.exists) return { keys: [] };
    const parsed = JSON.parse(await FileSystem.readAsStringAsync(path)) as CacheIndex;
    return Array.isArray(parsed.keys) ? parsed : { keys: [] };
  } catch {
    return { keys: [] };
  }
}

export async function readPublicCache<T>(key: string, maxAgeMs = 7 * 24 * 60 * 60 * 1000): Promise<T | null> {
  const directory = folder();
  if (!directory) return null;
  const path = `${directory}${keyFor(key)}.json`;
  try {
    const info = await FileSystem.getInfoAsync(path);
    if (!info.exists) return null;
    const entry = JSON.parse(await FileSystem.readAsStringAsync(path)) as CacheEntry<T>;
    return Number.isFinite(entry.saved_at) && Date.now() - entry.saved_at <= maxAgeMs ? entry.value : null;
  } catch {
    return null;
  }
}

export async function writePublicCache<T>(key: string, value: T): Promise<void> {
  const directory = folder();
  if (!directory) return;
  const serialized = JSON.stringify({ saved_at: Date.now(), value } satisfies CacheEntry<T>);
  if (serialized.length > MAX_ENTRY_BYTES) return;
  const task = async () => {
    try {
      await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
      const entryKey = keyFor(key);
      const path = `${directory}${entryKey}.json`;
      await FileSystem.writeAsStringAsync(`${path}.tmp`, serialized);
      if ((await FileSystem.getInfoAsync(path)).exists) await FileSystem.deleteAsync(path, { idempotent: true });
      await FileSystem.moveAsync({ from: `${path}.tmp`, to: path });
      const current = await readIndex(directory);
      const keys = [entryKey, ...current.keys.filter((item) => item !== entryKey)].slice(0, MAX_ENTRIES);
      const removed = current.keys.filter((item) => !keys.includes(item));
      await Promise.all(removed.map(async (item) => {
        const oldFile = `${directory}${item}.json`;
        if ((await FileSystem.getInfoAsync(oldFile)).exists) await FileSystem.deleteAsync(oldFile, { idempotent: true });
      }));
      await FileSystem.writeAsStringAsync(`${directory}${INDEX_FILE}`, JSON.stringify({ keys } satisfies CacheIndex));
    } catch {
      // A cache write must never turn a successful API response into a failed screen.
    }
  };
  writeQueue = writeQueue.then(task, task);
  await writeQueue;
}
