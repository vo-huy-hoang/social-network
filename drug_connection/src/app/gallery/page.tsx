// src/app/gallery/page.tsx
"use client";

import { useEffect, useState } from "react";
import { listAll, ref, getDownloadURL } from "firebase/storage";
import { storage } from "@/model/FireBase";

export default function Gallery() {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    const fetchImages = async () => {
      const imagesRef = ref(storage, "images/");
      try {
        const result = await listAll(imagesRef);
        const urls = await Promise.all(
          result.items.map((item) => getDownloadURL(item))
        );
        setImages(urls);
      } catch (error) {
        console.error("Error fetching images", error);
      }
    };

    fetchImages();
  }, []);

  return (
    <div>
      <h1>Gallery</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {images.map((url, index) => (
          <img key={index} src={url} alt={`Image ${index}`} width={200} />
        ))}
      </div>
    </div>
  );
}