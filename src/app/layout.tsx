import Sidebar from "@/components/extra/sidebar";
import NowPlayingBar from "@/components/extra/now-playing-bar";
import Decoration from "@/components/extra/win-decoration";
import AddButton from "@/components/extra/add";
import Topbar from "@/components/extra/topbar";
import { Outlet } from "react-router-dom";
import { useFs } from "./providers/fs-provider";

export default function Layout() {
    const { isFs } = useFs();

    return (
        <main className="w-screen h-screen flex flex-col overflow-hidden overscroll-none bg-background text-c-text select-none rounded-sm">
            <Decoration />
            {!isFs && <Topbar />}

            <div className="flex flex-1 overflow-hidden">
                {!isFs && <Sidebar />}
                <section className="flex-1 overflow-hidden mb-14">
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