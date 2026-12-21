import { useEffect } from "react";
import { getCurrentWebview } from "@tauri-apps/api/webview";

export function useFileDrop(onDrop: (paths: string[]) => void) {

    useEffect(() => {
        let unlisten: (() => void) | undefined;
        let cancelled = false;

        getCurrentWebview()
            .onDragDropEvent((event) => {
                if (event.payload.type === "drop") {
                    onDrop(event.payload.paths);
                }
            })
            .then((fn) => {
                if (cancelled) fn();
                else unlisten = fn;
            });

        return () => {
            cancelled = true;
            unlisten?.();
        };
    }, [onDrop]);
}