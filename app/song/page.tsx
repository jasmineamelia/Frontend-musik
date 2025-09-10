"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface Playlist {
  uuid: string;
  playlist_name: string;
  song_count: number;
}

export default function PlaylistPage() {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://learn.smktelkom-mlg.sch.id/ukl2/playlists")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setPlaylists(data.data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#ffd1dc] py-10 px-6 flex justify-center">
      <div className="w-full max-w-5xl">
        <h1 className="text-3xl font-bold text-center text-pink-700 mb-10">
          🎵 Song Playlist
        </h1>

        {loading ? (
          <p className="text-center text-gray-600">Loading playlists...</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {playlists.map((playlist) => (
              <li key={playlist.uuid}>
                <Link href={`/song/${playlist.uuid}`}>
                  <div className="bg-[#fff0f6] border border-[#f8c4d3] rounded-2xl p-5 shadow hover:shadow-xl hover:scale-[1.02] transition-all duration-200 cursor-pointer">
                    <h2 className="text-xl font-bold text-pink-700 mb-2">
                      {playlist.playlist_name}
                    </h2>
                    <p className="text-sm text-pink-500">
                      {playlist.song_count} lagu
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
