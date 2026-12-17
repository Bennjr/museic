import { useEffect, useState } from "react";
import { getCurrentWebview } from "@tauri-apps/api/webview";

export function useFileDrop(onDrop: (paths: string[]) => void) {
    const [isDropping, setDropping] = useState(false)

    useEffect(() => {
        let unlisten: (() => void) | undefined;
        let cancelled = false;

        getCurrentWebview()
            .onDragDropEvent((event) => {
                if (event.payload.type === "drop") {
                    onDrop(event.payload.paths);
                }
                setDropping(true)
            })
            .then((fn) => {
                if (cancelled) fn();
                else unlisten = fn;
                setDropping(false)
            });

        return () => {
            cancelled = true;
            unlisten?.();
        };
    }, [onDrop, isDropping]);
}