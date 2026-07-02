"use client";

import { useState, useCallback } from "react";
import PhotoAlbum from "react-photo-album";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 600,
    alt: "Warm Cuban restaurant dining atmosphere",
  },
  {
    src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 1000,
    alt: "Beautifully plated gourmet dish on table",
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 800,
    alt: "Fresh ingredients and cooking preparation",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 600,
    alt: "Restaurant interior with ambient lighting and decor",
  },
  {
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 600,
    alt: "Cozy restaurant corner with Cuban-inspired decor",
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 1000,
    alt: "Bar area with warm amber lighting and bottles",
  },
];

export function Gallery() {
  const [index, setIndex] = useState(-1);

  const slides = photos.map((p) => ({ src: p.src }));

  const openLightbox = useCallback(
    (_event: React.MouseEvent, _photo: object, index: number) => {
      setIndex(index);
    },
    []
  );

  return (
    <section id="gallery" className="py-20 md:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
            <span className="w-8 h-[1px] bg-accent/60" />
            Gallery
            <span className="w-8 h-[1px] bg-accent/60" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            A Taste of the Experience
          </h2>
          <p className="mt-4 text-foreground/60 max-w-xl mx-auto">
            Step inside A Lo Cubano — where every corner tells a story of Cuban
            warmth and flavor.
          </p>
        </div>

        {/* Photo Album */}
        <div className="[&_.react-photo-album]:gap-3">
          <PhotoAlbum
            layout="masonry"
            photos={photos}
            onClick={openLightbox}
            spacing={12}
            padding={0}
          />
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        styles={{
          container: { backgroundColor: "rgba(15, 10, 10, 0.95)" },
        }}
      />
    </section>
  );
}
