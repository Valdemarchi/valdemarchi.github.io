"use client";

import { useState } from "react";
import GalleryItem from "./GalleryItem";
import type { GalleryItemData } from "@/lib/types";

export default function GalleryClient({ items }: { items: GalleryItemData[] }) {
  const [list] = useState<GalleryItemData[]>(items || []);

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
      {list.map((item) => (
        <GalleryItem key={item.id} item={item} />
      ))}
    </div>
  );
}
