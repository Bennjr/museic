import { createContext, useCallback, useContext, useEffect, useMemo, useRef, ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const FS_ROUTE = "/full-screen";

type FsContextType = {
    isFs: boolean;
    toggle: () => void;
};

const FsContext = createContext<FsContextType | null>(null);

export function useFs() {
    const ctx = useContext(FsContext);
    if (!ctx) throw new Error("useFs must be used inside FsProvider");
    return ctx;
}

export default function FsProvider({ children }: { children: ReactNode }) {
    const { pathname, search } = useLocation();
    const navigate = useNavigate();

    const isFs = pathname === FS_ROUTE;
    const previous = useRef("/");

    useEffect(() => {
        if (!isFs) previous.current = pathname + search;
    }, [pathname, search, isFs]);

    const toggle = useCallback(() => {
        navigate(isFs ? previous.current : FS_ROUTE);
    }, [isFs, navigate]);

    const value = useMemo(() => ({ isFs, toggle }), [isFs, toggle]);

    return <FsContext.Provider value={value}>{children}</FsContext.Provider>;
}