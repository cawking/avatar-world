import { type IDBPDatabase, openDB } from "idb";

const DB_NAME = "avatar-world";
const DB_VERSION = 1;

let _db: Promise<IDBPDatabase> | null = null;

export function db(): Promise<IDBPDatabase> {
  if (!_db) {
    _db = openDB(DB_NAME, DB_VERSION, {
      upgrade(database) {
        if (!database.objectStoreNames.contains("kv")) {
          database.createObjectStore("kv");
        }
      },
    });
  }
  return _db;
}

export async function putValue<T>(key: string, value: T): Promise<void> {
  const d = await db();
  await d.put("kv", value, key);
}

export async function getValue<T>(key: string): Promise<T | undefined> {
  const d = await db();
  return (await d.get("kv", key)) as T | undefined;
}

export async function deleteValue(key: string): Promise<void> {
  const d = await db();
  await d.delete("kv", key);
}
