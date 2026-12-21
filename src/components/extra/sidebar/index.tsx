import { Home, ListMusic, LibraryBig, List, LayoutGrid, Rows3, Plus } from "lucide-react";
import { useRef, useState } from "react";
import type { ComponentType, PointerEvent as ReactPointerEvent } from "react";
import { useCollection, createCollection } from "../../../app/utils/playlist";
import type { Collection as Collection, deleteCollection } from "../../../app/utils/playlist";
import { useNavigate, useMatch, NavLink } from "react-router-dom";

type ViewMode = "list" | "compact" | "grid";

type CollectionViewProps = {
    collections: Collection[];
    activeId: number | null;
    onSelect: (id: number) => void;
};


const COLLAPSED_W = 64;
const MIN_W = 200;
const MAX_W = 420;
const COLLAPSE_AT = 140;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));


const itemState = (active: boolean) =>
    active
        ? "bg-white/10 text-white gradient-button"
        : "text-c-text/70 hover:bg-white/5 hover:text-white";

function CollectionCover({ className = "" }: { className?: string }) {
    return <div className={`bg-blue-500 shrink-0 shadow-sm ${className}`} />;
}


function CollectionList({ collections: playlists, activeId, onSelect }: CollectionViewProps) {
    return (
        <ul className="space-y-1">
            {playlists.map((list) => (
                <li key={list.id}>
                    <button
                        onClick={() => onSelect(list.id)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group w-full text-left ${itemState(list.id === activeId)}`}
                    >
                        <CollectionCover className="size-10 rounded-md" />
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium truncate">{list.name}</p>
                            <p className="text-xs text-c-text/50 truncate">{list.description}</p>
                        </div>
                    </button>
                </li>
            ))}
        </ul>
    );
}

function CollectionCompact({ collections: collections, activeId, onSelect }: CollectionViewProps) {
    return (
        <ul className="space-y-0.5">
            {collections.map((list) => (
                <li key={list.id}>
                    <button
                        onClick={() => onSelect(list.id)}
                        title={list.name}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-colors w-full text-left ${itemState(list.id === activeId)}`}
                    >
                        <CollectionCover className="size-5 rounded" />
                        <span className="text-sm truncate">{list.name}</span>
                    </button>
                </li>
            ))}
        </ul>
    );
}

function CollectionGrid({ collections: collections, activeId, onSelect }: CollectionViewProps) {
    return (
        <ul className="grid grid-cols-2 gap-2 px-1">
            {collections.map((list) => (
                <li key={list.id} className="min-w-0">
                    <button
                        onClick={() => onSelect(list.id)}
                        title={list.name}
                        className={`flex flex-col gap-1.5 p-2 rounded-lg transition-colors w-full text-left ${itemState(list.id === activeId)}`}
                    >
                        <CollectionCover className="w-full aspect-square rounded-md" />
                        <p className="text-xs font-medium truncate">{list.name}</p>
                    </button>
                </li>
            ))}
        </ul>
    );
}

function CollectionCollapsed({ collections: collections, activeId, onSelect }: CollectionViewProps) {
    return (
        <ul className="space-y-1">
            {collections.map((list) => (
                <li key={list.id}>
                    <button
                        onClick={() => onSelect(list.id)}
                        title={list.name}
                        aria-label={list.name}
                        className={`flex items-center justify-center size-12 rounded-lg transition-colors ${itemState(list.id === activeId)}`}
                    >
                        <CollectionCover className="size-8 rounded-md" />
                    </button>
                </li>
            ))}
        </ul>
    );
}

const VIEWS: Record<ViewMode, { component: ComponentType<CollectionViewProps>; icon: typeof List; label: string }> = {
    list: { component: CollectionList, icon: List, label: "List view" },
    compact: { component: CollectionCompact, icon: Rows3, label: "Compact view" },
    grid: { component: CollectionGrid, icon: LayoutGrid, label: "Grid view" },
};


function NavItem({
    to,
    icon: Icon,
    label,
    collapsed,
}: {
    to: string;
    icon: React.ElementType;
    label: string;
    collapsed: boolean;
}) {
    return (
        <NavLink
            to={to}
            end={to === "/"}
            title={collapsed ? label : undefined}
            aria-label={label}
            className={({ isActive }) =>
                `nav-item flex items-center py-2.5 rounded-lg w-full text-left ${collapsed ? "justify-center px-0" : "gap-3 px-3"
                } ${isActive ? "nav-item-active text-white" : "text-c-text/70 hover:text-white"}`
            }
        >
            <Icon className="size-5 shrink-0" />
            {!collapsed && <span className="font-medium">{label}</span>}
        </NavLink>
    );
}

function nextDefaultName(collections: Collection[]) {
    const base = "New Collection";
    const taken = new Set(collections.map((p) => p.name));
    if (!taken.has(base)) return base;
    let n = 2;
    while (taken.has(`${base} ${n}`)) n++;
    return `${base} ${n}`;
}

export default function Sidebar() {
    const navigate = useNavigate();
    const match = useMatch("/collection/:id");
    const activeId = match ? Number(match.params.id) : null;

    const [width, setWidth] = useState(256);
    const [collapsed, setCollapsed] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [view, setView] = useState<ViewMode>("list");
    const [creating, setCreating] = useState(false);

    const drag = useRef({ startX: 0, startW: 0 });

    const collections = useCollection();

    const handleCreate = async () => {
        if (creating) return;
        setCreating(true);
        try {
            const id = await createCollection(nextDefaultName(collections));
            navigate(`/collection/${id}`);
        } catch (e) {
            console.error(e);
        } finally {
            setCreating(false);
        }
    };


    const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { startX: e.clientX, startW: collapsed ? COLLAPSED_W : width };
        setDragging(true);
    };

    const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!dragging) return;
        const raw = drag.current.startW + (e.clientX - drag.current.startX);

        if (raw < COLLAPSE_AT) {
            setCollapsed(true);
        } else {
            setCollapsed(false);
            setWidth(clamp(raw, MIN_W, MAX_W));
        }
    };

    const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
        e.currentTarget.releasePointerCapture(e.pointerId);
        setDragging(false);
    };

    const currentWidth = collapsed ? COLLAPSED_W : width;
    const ActiveView = collapsed ? CollectionCollapsed : VIEWS[view].component;

    return (
        <div
            style={{ width: currentWidth }}
            className={`relative h-full z-20 shrink-0 ${dragging ? "" : "transition-[width] duration-150"}`}
        >
            <aside className="h-full w-full flex flex-col backdrop-blur-xl overflow-hidden">
                <div className={`${collapsed ? "p-2" : "p-4"} space-y-6 h-full flex flex-col`}>
                    <div className="flex flex-col gap-1 pb-4 border-b border-extra">
                        <NavItem to="/" icon={Home} label="Home" collapsed={collapsed} />
                        <NavItem to="/lyrics" icon={Home} label="Lyrics" collapsed={collapsed} />
                        <NavItem to="/library" icon={LibraryBig} label="Library" collapsed={collapsed} />
                    </div>

                    <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col">
                        {collapsed ? (
                            <div className="flex flex-col items-center gap-1 mb-3">
                                <ListMusic className="size-4 text-c-text/50 my-2" />
                                <button
                                    onClick={handleCreate}
                                    disabled={creating}
                                    className="p-2 rounded-md text-c-text/50 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-50"
                                    aria-label="New collection"
                                    title="New collection"
                                >
                                    <Plus className="size-4" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center justify-between px-3 mb-3">
                                <div className="flex items-center gap-2">
                                    <ListMusic className="size-4 text-c-text/50" />
                                    <span className="text-xs font-semibold uppercase tracking-wider text-c-text/50">
                                        Collections
                                    </span>
                                </div>
                                <div className="flex items-center gap-0.5">
                                    <button
                                        onClick={handleCreate}
                                        disabled={creating}
                                        className="p-1.5 rounded-md text-c-text/50 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-50"
                                        aria-label="New collection"
                                    >
                                        <Plus className="size-3.5" />
                                    </button>
                                    {(Object.keys(VIEWS) as ViewMode[]).map((mode) => {
                                        const Icon = VIEWS[mode].icon;
                                        return (
                                            <button
                                                key={mode}
                                                onClick={() => setView(mode)}
                                                aria-label={VIEWS[mode].label}
                                                className={`p-1.5 rounded-md transition-colors ${view === mode ? "bg-white/15 text-white" : "text-c-text/50 hover:text-white"
                                                    }`}
                                            >
                                                <Icon className="size-3.5" />
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {collections.length === 0 ? (
                            !collapsed && <p className="text-xs text-c-text/40 px-3">No collections yet</p>
                        ) : (
                            <ActiveView
                                collections={collections}
                                activeId={activeId}
                                onSelect={(id) => navigate(`/collection/${id}`)}
                            />
                        )}
                    </div>
                </div>
            </aside>

            {/* resize handle */}
            <div
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                style={{ touchAction: "none" }}
                className={`absolute right-0 top-0 bottom-0 w-1.5 cursor-col-resize z-50 transition-colors ${dragging ? "bg-white/30" : "bg-transparent hover:bg-white/20"
                    }`}
            />
        </div>
    );
}