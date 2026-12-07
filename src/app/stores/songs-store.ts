// add logic later

import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import { Song } from "../stores/player-store";

export function useSongs(command: string) {
    const [songs, setSongs] = useState<Song[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        invoke<Song[]>(command)
            .then(setSongs)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [command]);

    return { songs, loading };
}