"use client";

import React, { useEffect, useState } from "react";

interface Comment {
  comment_text: string;
  creator: string;
  createdAt: string;
}

interface Song {
  uuid: string;
  title: string;
  artist: string;
  description: string;
  source: string;
  thumbnail: string;
  likes: number;
  comments: Comment[];
}

interface SongListProps {
  playlistId: string;
}

export default function SongList({ playlistId }: SongListProps) {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!playlistId) return;

    setLoading(true);
    fetch(
      `https://learn.smktelkom-mlg.sch.id/ukl2/playlists/song-list/${playlistId}`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil daftar lagu");
        return res.json();
      })
      .then((data) => {
        if (data.success) {
          setSongs(data.data);
          setError(null);
        } else {
          setError("Gagal mengambil daftar lagu");
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [playlistId]);

  return (
    <div className="min-h-screen bg-pink-50 p-6 font-poppins">
      <h1 className="text-3xl font-bold mb-6 text-pink-700 text-center">
        Daftar Lagu Playlist
      </h1>

      {loading && (
        <p className="text-pink-400 text-center animate-pulse">
          Memuat lagu-lagu...
        </p>
      )}

      {error && (
        <p className="text-red-500 font-semibold text-center mb-4">{error}</p>
      )}

      {!loading && !error && songs.length === 0 && (
        <p className="text-pink-500 italic text-center">
          Playlist ini belum ada lagu nih 😢
        </p>
      )}

      {!loading && !error && songs.length > 0 && (
        <div className="max-w-3xl mx-auto space-y-8">
          {songs.map((song) => (
            <div
              key={song.uuid}
              className="bg-white rounded-lg shadow-md p-5 flex gap-4 hover:shadow-lg transition-shadow"
            >
              <img
                src={song.thumbnail}
                alt={song.title}
                className="w-24 h-24 rounded-md object-cover"
                onError={(e) => {
                  // fallback kalau gambar gagal load
                  (e.currentTarget as HTMLImageElement).src =
                    "https://via.placeholder.com/96x96?text=No+Image";
                }}
              />
              <div className="flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-pink-700">
                    {song.title}
                  </h2>
                  <p className="text-pink-500 italic">{song.artist}</p>
                  <p className="text-pink-600 mt-2">{song.description}</p>
                </div>

                <div className="mt-3 flex items-center justify-between text-pink-600">
                  <a
                    href={song.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-pink-800 font-medium"
                  >
                    Dengarkan 🎧
                  </a>
                  <p>❤️ {song.likes.toLocaleString()}</p>
                </div>

                {song.comments.length > 0 && (
                  <div className="mt-3 border-t border-pink-200 pt-3 text-pink-700">
                    <p className="font-semibold mb-1">Komentar:</p>
                    <ul className="space-y-1 max-h-28 overflow-y-auto">
                      {song.comments.map((c, i) => (
                        <li
                          key={i}
                          className="text-sm italic bg-pink-100 rounded p-1"
                          title={`${c.creator} - ${c.createdAt}`}
                        >
                          "{c.comment_text}" — <b>{c.creator}</b>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
