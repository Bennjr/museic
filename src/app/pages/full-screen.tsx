import { useRef, useState } from "react";

const MIN_WIDTH = 300;
const MAX_WIDTH = 1280;

const temp_data = Array.from({ length: 7 }, (_, i) => ({
    id: i,
    name: "Some name",
    cover: "Some name",
}));

export default function FullScreen() {
    const [width, setWidth] = useState(256);
    const drag = useRef<{ startX: number; startWidth: number } | null>(null);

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
        <div className="w-full h-full min-h-0 flex">
            <section className="flex-1 min-w-0 min-h-0">
                <div className="flex w-full h-full bg-blue-500 items-center justify-center">
                    <img
                        src="/uraliin.jpg"
                        alt="song cover"
                        className="max-w-full max-h-full object-contain xl:p-6 rounded-lg"
                    />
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
                className="shrink-0 min-h-0 flex flex-col gap-4"
            >
                <div className="w-full h-16 shrink-0 bg-blue-500 flex flex-row gap-6">
                    <button>One</button>
                    <button>Two</button>
                    <button>Three</button>
                    <button>Four</button>
                </div>
                <ul className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-4">
                    {temp_data.map((i) => (
                        <li key={i.id} className="w-full h-12 bg-gray-500 rounded-sm shrink-0">
                            <p>{i.name}</p>
                        </li>
                    ))}
                </ul>
            </aside>
        </div>
    );
}