"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Gallery() {
  const galleryIds = ["gallery-2", "gallery-3", "gallery-4", "gallery-5", "gallery-6", "gallery-7"];
  const IMAGES = galleryIds.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  return (
    <section id="gallery" className="py-24 px-6 bg-black/40">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="font-headline text-4xl font-bold uppercase tracking-widest mb-2">CAFÉ <span className="text-primary">LIFE</span></h2>
          <div className="h-1 w-20 bg-primary" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {IMAGES.map((img, i) => (
            <div 
              key={img?.id || i} 
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              <Image 
                src={img?.imageUrl || ""} 
                alt={img?.description || "Gaming Scene"}
                width={i === 0 ? 1600 : 800}
                height={i === 0 ? 1600 : 800}
                className="object-cover w-full h-full aspect-square transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={img?.imageHint || "gaming cafe"}
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="font-headline font-bold text-white uppercase tracking-widest border-b-2 border-white pb-1">View Shot</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
