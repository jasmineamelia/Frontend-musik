"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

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
}

interface SongDetail extends Song {
  comments: Comment[];
}

export default function PlaylistDetail() {
  const params = useParams();
  const [songs, setSongs] = useState<Song[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Detail lagu untuk modal
  const [detail, setDetail] = useState<SongDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchSongs = async () => {
    setLoading(true);
    let url = `https://learn.smktelkom-mlg.sch.id/ukl2/playlists/song-list/${params.id}`;
    if (search) {
      url += `?search=${encodeURIComponent(search)}`;
    }

    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setSongs(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch songs:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch daftar lagu saat search atau params.id berubah
  useEffect(() => {
    fetchSongs();
  }, [search, params.id]);

  // Fetch detail lagu per uuid (dipanggil saat klik)
  const fetchDetail = async (uuid: string) => {
    setLoadingDetail(true);
    try {
      const res = await fetch(
        `https://learn.smktelkom-mlg.sch.id/ukl2/playlists/song/${uuid}`
      );
      const data = await res.json();
      if (data.success) {
        setDetail(data.data);
        setModalOpen(true);
      }
    } catch (error) {
      console.error("Failed to fetch song detail:", error);
    } finally {
      setLoadingDetail(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#ffe6f0] py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-pink-700 mb-6">🎧 Song List</h1>

        <div className="mb-6 flex justify-center">
          <input
            type="text"
            placeholder="Cari berdasarkan judul atau artis..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md p-3 rounded-xl border border-pink-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {loading ? (
          <p className="text-center text-pink-500">Loading songs...</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {songs.map((song) => (
              <div
                key={song.uuid}
                className="bg-white rounded-xl p-4 shadow-md border border-pink-200 hover:shadow-lg transition cursor-pointer"
                onClick={() => fetchDetail(song.uuid)}
              >
                <div className="flex gap-4">
                  <img
                    src={`https://learn.smktelkom-mlg.sch.id/ukl2/thumbnail/${song.thumbnail}`}
                    alt={song.title}
                    className="w-28 h-28 object-cover rounded-lg border border-pink-300"
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-pink-700">{song.title}</h2>
                    <p className="text-sm text-pink-500">By {song.artist}</p>
                    <p className="text-sm mt-2 text-pink-400">{song.description}</p>
                    <a
                      href={song.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-pink-600 hover:underline text-sm font-medium"
                      onClick={(e) => e.stopPropagation()} // supaya klik link ga buka modal
                    >
                      ▶ Lihat di YouTube
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal detail lagu */}
      {modalOpen && detail && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {loadingDetail ? (
              <p className="text-pink-500 text-center">Loading detail...</p>
            ) : (
              <>
                <button
                  onClick={() => setModalOpen(false)}
                  className="absolute top-4 right-4 text-pink-700 hover:text-pink-900 font-bold text-xl"
                  aria-label="Close modal"
                >
                  &times;
                </button>
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Perbaikan: tambahkan '/thumbnail/' di path gambar */}
                  <img
                    src={`https://learn.smktelkom-mlg.sch.id/ukl2/thumbnail/${detail.thumbnail}`}
                    alt={detail.title}
                    className="w-full md:w-48 h-48 object-cover rounded-lg border border-pink-300"
                  />
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-pink-700 mb-2">{detail.title}</h1>
                    <h2 className="text-xl text-pink-600 mb-4">By {detail.artist}</h2>
                    <p className="text-pink-500 mb-4">{detail.description}</p>
                    <a
                      href={detail.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mb-6 text-pink-600 hover:underline font-semibold"
                    >
                      ▶ Watch on YouTube
                    </a>
                    <p className="text-pink-700 font-semibold mb-4">
                      Likes: {detail.likes.toLocaleString()}
                    </p>

                    <div>
                      <h3 className="text-2xl font-semibold text-pink-700 mb-4">Comments</h3>
                      {detail.comments.length === 0 ? (
                        <p className="text-pink-500">No comments yet.</p>
                      ) : (
                        <ul className="space-y-4 max-h-64 overflow-y-auto">
                          {detail.comments.map((comment, idx) => (
                            <li
                              key={idx}
                              className="bg-pink-50 border border-pink-200 rounded-lg p-4 shadow-sm"
                            >
                              <p className="text-pink-600 italic mb-2">"{comment.comment_text}"</p>
                              <p className="text-pink-700 font-semibold">{comment.creator}</p>
                              <p className="text-pink-400 text-sm">{comment.createdAt}</p>
                              
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
