"use client";

import axios from "axios";
import { useEffect, useState } from "react";

export default function Events() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchImages() {
      try {
        const res = await axios.get("/api/v1/event_images");
        setImages(res.data);
      } catch (error) {
        console.error("Unable to load event images", error);
      } finally {
        setLoading(false);
      }
    }
    fetchImages();
  }, []);
  return (
    <main className="min-h-screen pt-28">
      <section className="section-shell py-12">
        <div className="mb-10">
          <span className="section-kicker">Campus moments</span>
          <h1 className="section-title mt-4">Events & experiences</h1>
          <p className="section-copy mt-3">
            A look at learning, collaboration and moments from our community.
          </p>
        </div>
        {loading ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <div className="spinner" />
          </div>
        ) : images.length ? (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="card-modern mb-5 break-inside-avoid overflow-hidden p-2"
              >
                <img
                  src={img}
                  alt={`Sky Software event ${idx + 1}`}
                  className="w-full rounded-xl object-cover transition duration-500 hover:scale-[1.02]"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
            Event photos will appear here soon.
          </p>
        )}
      </section>
    </main>
  );
}
