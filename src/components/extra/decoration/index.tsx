import { X, Minus, Square, Copy, Search, Cog } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { openSettings } from "@/app/utils/open-settings";

const appWindow = getCurrentWindow();

export default function Decoration() {
    const [isMaximized, setIsMaximized] = useState(false);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const previousPath = useRef<string>("/");

    const handleChange = (value: string) => {
        setSearch(value);
        const trimmed = value.trim();

        if (trimmed) {
            if (location.pathname !== "/search") {
                previousPath.current = location.pathname + location.search;
            }
            navigate(`/search?q=${encodeURIComponent(value)}`, {
                replace: location.pathname === "/search",
            });
        } else if (location.pathname === "/search") {
            navigate(previousPath.current);
        }
    };

    useEffect(() => {
        if (location.pathname !== "/search" && search) {
            setSearch("");
        }
    }, [location.pathname]);

    useEffect(() => {
        const sync = () => appWindow.isMaximized().then(setIsMaximized);
        sync();

        const unlisten = appWindow.onResized(sync);
        return () => {
            unlisten.then((f) => f());
        };
    }, []);

    const buttonClass =
        "h-full px-3 rounded-sm flex items-center justify-center hover:bg-gray-500 transition-default";

    return (
        <div className="w-full h-10 grid grid-cols-5 bg-background">
            <section data-tauri-drag-region className="flex flex-row items-center px-2">
                <img src="/brand/logo-white-on-nothing.svg" alt="" className="size-5" />
                <h1 className="text-sm font-bold">Museic</h1>
            </section>
            <section data-tauri-drag-region className="relative flex w-full col-span-3 justify-center p-0.5">
                <div className="relative flex w-[80%] h-[90%] mt-auto">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-c-text/50 pointer-events-none" />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => handleChange(e.target.value)}
                        className="w-full h-full pl-10 pr-3 rounded-lg bg-foreground text-sm placeholder:text-c-text/40 outline-none focus:bg-white/15 transition-colors"
                    />
                </div>
            </section>
            <section data-tauri-drag-region className="w-full h-8 flex flex-row justify-end py-5">
                <button onClick={openSettings} className="h-full px-3 rounded-sm flex items-center justify-center hover:bg-gray-500 transition-default">
                    <Cog />
                </button>
                <div className="flex flex-row">
                    <button className={buttonClass} onClick={() => appWindow.minimize()}>
                        <Minus size={16} />
                    </button>
                    <button className={buttonClass} onClick={() => appWindow.toggleMaximize()}>
                        {isMaximized ? <Copy size={14} /> : <Square size={14} />}
                    </button>
                    <button
                        className="h-full px-3 flex items-center justify-center hover:bg-red-600 transition-default"
                        onClick={() => appWindow.close()}
                    >
                        <X size={16} />
                    </button>
                </div>
            </section>
        </div>
    );
}

function PageOptions() {
    return (
        <div>
            <p>hello</p>
        </div>
    )
}