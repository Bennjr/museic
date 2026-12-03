use std::sync::Mutex;
use tauri::{menu::MenuItem, Wry};

// ══════════════════════════════════════
//  Song
// ══════════════════════════════════════

#[derive(Debug, Clone, serde::Serialize, sqlx::FromRow)]
pub struct Song {
    pub id: i64,
    pub name: String,
    pub description: Option<String>,
    pub play_count: i32,
    pub last_played: Option<String>,
    pub author: Option<String>,
    pub added: Option<String>,
    pub length: Option<String>,
    pub path: String,
    pub cover: Option<String>,
}

pub const SONG_COLUMNS: &str =
    "id, name, description, play_count, last_played, author, added, length, path, cover";

pub struct CurrentSong(pub Mutex<Option<i64>>);

#[derive(serde::Serialize)]
pub struct Progress {
    pub position_secs: f64,
    pub duration_secs: Option<f64>,
    pub is_paused: bool,
    pub current_song_id: Option<i64>,
}

pub enum EPlayback {
    Play { path: String },
    Pause,
    Resume,
    Stop,
    Seek { position_secs: f64 },
    SetVolume { volume: f32 },
}

// ══════════════════════════════════════
//  QUEUE
// ══════════════════════════════════════

#[derive(Clone, Default, serde::Serialize)]
pub struct Queue {
    pub songs: Vec<Song>,
    pub current_index: Option<usize>,
}

impl Queue {
    pub fn current(&self) -> Option<&Song> {
        self.current_index.and_then(|i| self.songs.get(i))
    }

    pub fn next(&mut self) -> Option<&Song> {
        let i = self.current_index? + 1;
        if i < self.songs.len() {
            self.current_index = Some(i);
            self.songs.get(i)
        } else {
            None
        }
    }

    pub fn previous(&mut self) -> Option<&Song> {
        let i = self.current_index?.checked_sub(1)?;
        self.current_index = Some(i);
        self.songs.get(i)
    }
}

pub struct QueueState(pub Mutex<Queue>);

// ══════════════════════════════════════
//  DATABASE
// ══════════════════════════════════════

#[derive(serde::Serialize, sqlx::FromRow, Clone)]
pub struct Collection {
    pub id: i64,
    pub name: String,
    pub description: String,
    pub created: String,
}

// ══════════════════════════════════════
//  Tray icon
// ══════════════════════════════════════

pub struct TrayItems {
    pub current_song: MenuItem<Wry>,
}
