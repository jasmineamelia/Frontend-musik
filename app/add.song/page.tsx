"use client";

import { useState } from "react";

export default function AddSong() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [description, setDescription] = useState("");
  const [source, setSource] = useState("");
  const [thumbnail, setThumbnail] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File) => {
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
    const maxSize = 2 * 1024 * 1024; // 2MB

    if (!allowedTypes.includes(file.type)) {
      return "File harus PNG, JPG, atau JPEG";
    }
    if (file.size > maxSize) {
      return "Ukuran file maksimal 2MB";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);
    setMessage(null);

    if (!title || !artist || !description || !source || !thumbnail) {
      setError("Semua field wajib diisi");
      return;
    }

    const fileError = validateFile(thumbnail);
    if (fileError) {
      setError(fileError);
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("artist", artist);
      formData.append("description", description);
      formData.append("source", source);
      formData.append("thumbnail", thumbnail);

      const res = await fetch("https://learn.smktelkom-mlg.sch.id/ukl2/playlists/song", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setMessage("Song has created");
        setTitle("");
        setArtist("");
        setDescription("");
        setSource("");
        setThumbnail(null);
        (document.getElementById("thumbnail") as HTMLInputElement).value = "";
      } else {
        setError(data.message || "Gagal membuat song");
      }
    } catch (err) {
      setError("Terjadi kesalahan saat mengirim data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50 p-6">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-lg border border-pink-200">
        <h1 className="text-3xl font-extrabold text-pink-700 mb-8 text-center tracking-wide">
          Add New Song
        </h1>

        {message && (
          <p className="bg-pink-100 text-pink-700 p-3 rounded mb-4 text-center font-medium">
            {message}
          </p>
        )}

        {error && (
          <p className="bg-pink-200 text-pink-900 p-3 rounded mb-4 text-center font-semibold">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
          <div>
            <label htmlFor="title" className="block mb-2 font-semibold text-pink-600">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-4 border border-pink-300 rounded-2xl bg-pink-50 text-pink-900 placeholder-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-300"
              placeholder="Masukkan judul lagu"
              required
            />
          </div>

          <div>
            <label htmlFor="artist" className="block mb-2 font-semibold text-pink-600">
              Artist
            </label>
            <input
              id="artist"
              type="text"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              className="w-full p-4 border border-pink-300 rounded-2xl bg-pink-50 text-pink-900 placeholder-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-300"
              placeholder="Nama artis"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block mb-2 font-semibold text-pink-600">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full p-4 border border-pink-300 rounded-2xl bg-pink-50 text-pink-900 placeholder-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-300 resize-none"
              placeholder="Deskripsi lagu"
              required
            />
          </div>                 

          <div>
            <label htmlFor="source" className="block mb-2 font-semibold text-pink-600">
              Source (URL)
            </label>
            <input
              id="source"
              type="url"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full p-4 border border-pink-300 rounded-2xl bg-pink-50 text-pink-900 placeholder-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-300"
              placeholder="https://example.com/song.mp3"
              required
            />
          </div>

          <div>
            <label htmlFor="thumbnail" className="block mb-2 font-semibold text-pink-600">
              Thumbnail (PNG, JPG, JPEG max 2MB)
            </label>
            <input
              id="thumbnail"
              type="file"
              accept="image/png, image/jpeg, image/jpg"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  setThumbnail(e.target.files[0]);
                }
              }}
              className="w-full text-pink-600 bg-pink-100 border border-pink-300 rounded-2xl cursor-pointer"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-600 text-white font-semibold py-4 rounded-3xl hover:bg-pink-700 transition disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Add Song"}
          </button>
        </form>
      </div>
    </div>
  );
}
