import SongRow from "@/components/common/song-row"
import { useEffect, useRef, useState } from "react";
import { Song } from "../../stores/player-store";
import { Play } from "lucide-react"

const MIN_WIDTH = 300;
const MAX_WIDTH = 1280;

export default function FullScreen() {
    const [songs, setSongs] = useState<Song[]>([]);
    const [width, setWidth] = useState(256);
    const drag = useRef<{ startX: number; startWidth: number } | null>(null);

    useEffect(() => {
        //setSongs(invoke(""))
    })

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { startX: e.clientX, startWidth: width };
    };

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!drag.current) return;
        const delta = drag.current.startX - e.clientX;
        const next = drag.current.startWidth + delta;
        setWidth(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, next)));
    };

    const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        e.currentTarget.releasePointerCapture(e.pointerId);
        drag.current = null;
    };

    return (
        <div className="page-default w-full h-full min-h-0 flex">
            <section className="flex-1 min-w-0 min-h-0 overflow-y-scroll">
                <div className="relative flex w-full h-full items-center justify-center xl:p-32">
                    <img
                        src="/uraliin.jpg"
                        alt="song cover"
                        className="w-full h-full object-contain"
                    />
                    <div className="absolute bg-black/90 p-4 rounded-full">
                        <Play className="w-8 h-auto" />
                    </div>
                </div>
                <div className="p-8 flex flex-col gap-8">
                    <div className="w-full h-auto bg-foreground-dark p-4 rounded-lg">
                        <p>Some desc</p>
                    </div>
                    <div className="w-full h-auto bg-foreground-dark p-4 rounded-lg">
                        <p>Some other stuff</p>
                    </div>
                </div>
            </section>

            <div
                role="separator"
                aria-orientation="vertical"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                className="w-2 shrink-0 cursor-col-resize touch-none hover:bg-white/20 active:bg-white/30 transition-colors"
            />

            <aside
                style={{ width }}
                className="shrink-0 min-h-0 flex flex-col gap-4 px-4 py-8 border-l border-foreground"
            >
                <div className="w-full h-16 shrink-0 flex flex-row gap-6 border-b border-foreground mt-20">
                    <button className="w-full border-white active:border-b">UP NEXT</button>
                    <button className="w-full">RELATED</button>
                </div>
                <ul className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-4">
                    {songs.map((song: Song) => (
                        <li key={song.id} className="w-full h-12 bg-foreground rounded-sm shrink-0">
                            <SongRow song={song} index={1} fields={["index", "name", "length"]} />
                        </li>
                    ))}
                </ul>
            </aside>
        </div>
    );
}