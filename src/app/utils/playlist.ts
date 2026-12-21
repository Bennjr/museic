import { useEffect, useSyncExternalStore } from "react";
import { invoke } from "@tauri-apps/api/core";

export type Collection = { id: number; name: string; description: string; created: string };

let playlists: Collection[] = [];
let initialLoad: Promise<void> | null = null;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

export async function refreshCollection() {
    try {
        playlists = await invoke<Collection[]>("get_playlists");
        emit();
    } catch (e) {
        console.error(e);
    }
}

export async function createCollection(name: string, description = "") {
    const id = await invoke<number>("create_playlist", { name: name, description: description });
    await refreshCollection();
    return id;
}

export async function deleteCollection(id: number) {
    await invoke("delete_playlist", { id: id });
    await refreshCollection();
}

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};
const getSnapshot = () => playlists;

export function useCollection() {
    const list = useSyncExternalStore(subscribe, getSnapshot);
    useEffect(() => {
        initialLoad ??= refreshCollection();
    }, []);
    return list;
}