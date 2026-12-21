import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-config";

export function LivelyGallery() {
  const gallery = SITE_CONFIG.lively.gallery;
  return (
    <section className="lively-gallery" aria-label="Guide gallery">
      <div className="lively-gallery-head">
        <h2>Inside the guide</h2>
        <span>Illustrative photos — not test or before/after shots</span>
      </div>
      <div className="lively-gallery-grid">
        {gallery.map((item) => (
          <figure key={item.src}>
            <Image src={item.src} alt={item.alt} width={1200} height={900} />
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
