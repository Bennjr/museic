import Sidebar from "@/components/extra/sidebar";
import NowPlayingBar from "@/components/extra/now-playing-bar";
import Decoration from "@/components/extra/decoration";
import { Outlet } from "react-router-dom";
import { useFs } from "./providers/fs-provider";
import { useFileDrop, isDropping } from "./utils/filedrop";

export default function Layout() {
    const { isFs } = useFs();
    const navigate = useNavigate();

    const handleDrop = useCallback((paths: string[]) => {
        console.log(paths);
        navigate("/add");
    }, [navigate]);

    useFileDrop(handleDrop);

    return (
        <main className="w-screen h-screen border border-1 border-extra flex flex-col overflow-hidden overscroll-none bg-background text-c-text select-none rounded-lg" style={isDropping ? "bg-black" : "bg-background"}>
            <Decoration />

            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <section className="flex-1 overflow-hidden mb-14 p-1 rounded-lg">
                    <Outlet />
                </section>
            </div>

            <div className="fixed bottom-0 left-0 right-0 z-50">
                <NowPlayingBar />
            </div>
            {!isFs && (
                <div className="fixed bottom-16 right-5 z-50">
                    <AddButton />
                </div>
            )}
        </main>
    );
}

import { Plus } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCallback } from "react";

function AddButton() {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const isActive = pathname === "/add";

    return (
        <button
            onClick={() => navigate("/add")}
            aria-label="Add music"
            className={`size-12 rounded-full flex items-center justify-center shadow-lg transition-colors active:scale-90 transition-default ${isActive
                ? "bg-white text-black"
                : "bg-accent text-white hover:bg-white hover:text-black"
                }`}
        >
            <Plus className="size-5" />
        </button>
    );
}