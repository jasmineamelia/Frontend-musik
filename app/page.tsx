"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface Playlist {
  uuid: string;
  playlist_name: string;
  song_count: number;
}

export default function PlaylistPage() {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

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
    <div className="min-h-screen flex bg-[#ffd1dc] text-pink-700">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-[#fff0f6] border-r border-[#f8c4d3] px-5 py-6">
        {/* Logo */}
        <div className="flex items-center mb-8 animate-fade-in-down">
          <span className="bg-pink-400 rounded-full w-8 h-8 flex items-center justify-center mr-2 text-white font-bold text-xl animate-spin-slow">🎵</span>
          <span className="text-2xl font-bold tracking-wide">Pinkify</span>
        </div>
        {/* Main Menu */}
        <nav className="mb-8">
          <ul className="space-y-2 font-semibold">
            <li>
              <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-pink-100 transition">
                <span className="material-icons">home</span> Home
              </Link>
            </li>
            <li>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-pink-100 transition">
                <span className="material-icons">search</span> Search
              </Link>
            </li>
            <li>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-pink-100 transition">
                <span className="material-icons">library_music</span> Your Library
              </Link>
            </li>
          </ul>
        </nav>
        {/* Playlist List */}
        <div className="flex-1 overflow-y-auto">
          <h3 className="text-xs uppercase tracking-widest text-pink-400 mb-3">Playlists</h3>
          <ul className="space-y-1">
            {loading ? (
              <li className="text-pink-300 text-sm animate-pulse">Loading...</li>
            ) : playlists.length === 0 ? (
              <li className="text-pink-300 text-sm">No playlists</li>
            ) : (
              playlists.map((playlist, idx) => (
                <li
                  key={playlist.uuid}
                  style={{
                    animation: `fadeIn 0.5s ease ${(idx + 1) * 0.07}s both`,
                  }}
                >
                  <Link
                    href={`/song/${playlist.uuid}`}
                    className={`block px-3 py-2 rounded hover:bg-pink-100 transition ${
                      pathname === `/song/${playlist.uuid}` ? "bg-pink-200 font-bold" : ""
                    }`}
                  >
                    {playlist.playlist_name}
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
        {/* User */}
        <div className="mt-8 flex items-center gap-3 animate-fade-in-up">
          <img
            src="https://ui-avatars.com/api/?name=User&background=ffd1dc&color=de3163"
            alt="User"
            className="w-8 h-8 rounded-full border-2 border-pink-400 transition-transform duration-300 hover:scale-110 shadow"
          />
          <span className="font-semibold">User</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-gradient-to-b from-[#fff0f6] to-[#ffd1dc]">
        <header className="flex items-center justify-between mb-10 animate-fade-in-down">
          <h1 className="text-3xl font-bold">Good Afternoon</h1>
          <button className="bg-pink-500 hover:bg-pink-400 text-white px-4 py-2 rounded-full font-bold shadow transition-all duration-200 hover:scale-105 active:scale-95">
            + Create Playlist
          </button>
        </header>
        <div>
          <h2 className="text-xl font-bold mb-6">Your Playlists</h2>
          {loading ? (
            <p className="text-pink-400 animate-pulse">Loading playlists...</p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {playlists.map((playlist, idx) => (
                <li
                  key={playlist.uuid}
                  style={{
                    animation: `fadeInUp 0.7s cubic-bezier(.39,.575,.565,1) ${(idx + 1) * 0.09}s both`,
                  }}
                >
                  <Link href={`/song/${playlist.uuid}`}>
                    <div className="bg-[#fff0f6] rounded-lg p-5 shadow hover:shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer group flex flex-col items-center border border-[#f8c4d3]">
                      <div className="w-24 h-24 bg-[#ffd1dc] rounded-lg mb-4 flex items-center justify-center text-4xl group-hover:bg-pink-400 transition-all duration-200">
                        <span className="material-icons text-pink-400 group-hover:text-white transition-all duration-200">music_note</span>
                      </div>
                      <h2 className="text-lg font-bold mb-1 group-hover:text-pink-500 transition-all duration-200">{playlist.playlist_name}</h2>
                      <p className="text-xs text-pink-400">{playlist.song_count} lagu</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      {/* Google Material Icons CDN */}
      <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
      {/* Animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px);}
          to { opacity: 1; transform: none;}
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px);}
          to { opacity: 1; transform: none;}
        }
        .animate-fade-in-down {
          animation: fadeIn 0.7s cubic-bezier(.39,.575,.565,1) both;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.7s cubic-bezier(.39,.575,.565,1) both;
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          100% { transform: rotate(360deg);}
        }
      `}</style>
    </div>
  );
}