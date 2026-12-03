import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";

type FsContextType = {
    isFs: boolean;
    enter: () => void;
    exit: () => void;
    toggle: () => void;
};

const FsContext = createContext<FsContextType | null>(null);

export function useFs() {
    const ctx = useContext(FsContext);
    if (!ctx) throw new Error("useFs must be used inside FsProvider");
    return ctx;
}

export default function FsProvider({ children }: { children: ReactNode }) {
    const [isFs, setIsFs] = useState(false);

    const enter = useCallback(() => setIsFs(true), []);
    const exit = useCallback(() => setIsFs(false), []);
    const toggle = useCallback(() => setIsFs((v) => !v), []);

    useEffect(() => {
        if (!isFs) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsFs(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isFs]);

    const value = useMemo(() => ({ isFs, enter, exit, toggle }), [isFs, enter, exit, toggle]);

    return <FsContext.Provider value={value}>{children}</FsContext.Provider>;
}