// components/song-row.tsx
import { Song } from "@/app/stores/player-store";
import { invoke } from "@tauri-apps/api/core";
import { Play } from "lucide-react";

export type SongField =
    | "index"
    | "cover"
    | "name"
    | "author"
    | "description"
    | "added"
    | "length";

const FIELD_ORDER: SongField[] = [
    "index",
    "cover",
    "name",
    "author",
    "description",
    "added",
    "length",
];

export const DEFAULT_FIELDS: SongField[] = [
    "index",
    "cover",
    "name",
    "author",
    "description",
    "added",
    "length",
];

const COLUMN_WIDTH: Record<SongField, string> = {
    index: "24px",
    cover: "40px",
    name: "minmax(0,2fr)",
    author: "minmax(0,1fr)",
    description: "minmax(0,1fr)",
    added: "120px",
    length: "64px",
};

const EDITABLE: SongField[] = ["name", "author", "description", "added"];

function orderFields(fields: SongField[]): SongField[] {
    return FIELD_ORDER.filter((f) => fields.includes(f));
}

export function songGridTemplate(fields: SongField[] = DEFAULT_FIELDS) {
    return orderFields(fields).map((f) => COLUMN_WIDTH[f]).join(" ");
}

type Props = {
    song: Song;
    index?: number;
    fields?: SongField[];
    onPlay?: (songId: number) => void;
    onChange?: (songId: number, field: string, value: string) => void;
    className?: string;
};

function Text({
    value,
    editable,
    onChange,
    className,
}: {
    value: string;
    editable: boolean;
    onChange?: (v: string) => void;
    className: string;
}) {
    if (!editable) return <span className={`${className} truncate block`}>{value}</span>;
    return (
        <input
            value={value ?? ""}
            onChange={(e) => onChange?.(e.target.value)}
            className={`${className} w-full min-w-0 bg-transparent truncate outline-none focus:bg-white/10 rounded px-1 -ml-1`}
        />
    );
}

export default function SongRow({
    song,
    index = 0,
    fields = DEFAULT_FIELDS,
    onPlay,
    onChange,
    className = "",
}: Props) {
    const cols = orderFields(fields);
    const play = onPlay ?? ((id: number) => invoke("play_song_from_db", { id }).catch(console.error));

    const text = (field: SongField, style: string) => {
        const key = field as "name" | "author" | "description" | "added";
        return (
            <Text
                value={String(song[key] ?? "")}
                editable={!!onChange && EDITABLE.includes(field)}
                onChange={(v) => onChange?.(song.id, field, v)}
                className={style}
            />
        );
    };

    const cell: Record<SongField, React.ReactNode> = {
        index: (
            <div className="text-sm opacity-50 tabular-nums relative">
                <span className="group-hover:hidden">{index + 1}</span>
                <button
                    onClick={() => play(song.id)}
                    aria-label="Play"
                    className="hidden group-hover:block absolute left-0 top-1/2 -translate-y-1/2"
                >
                    <Play className="size-4 fill-current" />
                </button>
            </div>
        ),
        cover: (
            <div className="size-10 rounded bg-white/10 shrink-0 overflow-hidden">
                {(song as any).cover && (
                    <img src={(song as any).cover} alt="" className="size-full object-cover" />
                )}
            </div>
        ),
        name: text("name", "font-medium"),
        author: text("author", "text-sm opacity-60"),
        description: text("description", "text-sm opacity-60"),
        added: text("added", "text-sm opacity-50"),
        length: <div className="text-sm opacity-50 text-right tabular-nums">{song.length}</div>,
    };

    return (
        <div
            style={{ gridTemplateColumns: songGridTemplate(cols) }}
            className={`group grid gap-4 px-3 py-2 rounded-md hover:bg-white/5 transition-colors items-center ${className}`}
        >
            {cols.map((f) => (
                <div key={f} className="min-w-0">
                    {cell[f]}
                </div>
            ))}
        </div>
    );
}