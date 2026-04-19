export type GalleryPair = {
  id: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAltKey: string;
  afterAltKey: string;
};

export const galleryPairs: GalleryPair[] = [
  {
    id: "kitchen",
    beforeSrc:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    afterSrc:
      "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1200&q=80",
    beforeAltKey: "gallery.alt.beforeKitchen",
    afterAltKey: "gallery.alt.afterKitchen",
  },
  {
    id: "living",
    beforeSrc:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    afterSrc:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    beforeAltKey: "gallery.alt.beforeLiving",
    afterAltKey: "gallery.alt.afterLiving",
  },
  {
    id: "bath",
    beforeSrc:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80",
    afterSrc:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    beforeAltKey: "gallery.alt.beforeBath",
    afterAltKey: "gallery.alt.afterBath",
  },
];
