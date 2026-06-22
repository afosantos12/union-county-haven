import { useEffect, useRef, useState } from "react";
import { FadeUp } from "@/components/site/FadeUp";
import { ListingModal, type ListingData } from "@/components/site/ListingModal";
import { useIdxClickInterceptor } from "@/components/site/useIdxClickInterceptor";

// IDX Broker Showcase Widget
// - Whitelist the site domain in IDX Broker → Account Settings → Approved Domains
// - Listings sync automatically from GSMLS, Jersey MLS, and Ocean/Monmouth MLS
//
// The widget container is kept alive at module level so it survives SPA navigation.
// On each mount we move it into the component; on unmount we detach (not destroy) it.
// This prevents the async IDX script from ever loading twice.
let idxPersistentNode: HTMLDivElement | null = null;

function getIdxNode(): HTMLDivElement {
  if (!idxPersistentNode) {
    idxPersistentNode = document.createElement("div");
    idxPersistentNode.className = "w-full";

    const script = document.createElement("script");
    script.charset = "UTF-8";
    script.type = "text/javascript";
    script.id = "idxwidgetsrc-44006";
    script.src = "//michelledavidrealtygroup.idxbroker.com/idx/customshowcasejs.php?widgetid=44006";
    idxPersistentNode.appendChild(script);
  }
  return idxPersistentNode;
}

function IdxWidget() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeListing, setActiveListing] = useState<ListingData | null>(null);

  useIdxClickInterceptor(mountRef, setActiveListing);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const node = getIdxNode();
    mount.appendChild(node);

    return () => {
      if (node.parentNode === mount) mount.removeChild(node);
    };
  }, []);

  return (
    <>
      <div ref={mountRef} className="w-full" />
      <ListingModal listing={activeListing} onClose={() => setActiveListing(null)} />
    </>
  );
}

export function FeaturedListings() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <FadeUp className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow">Featured Listings</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              A curated selection of
              <span className="italic"> remarkable homes</span>
            </h2>
          </div>
          <a
            href="/search"
            className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-navy"
          >
            View all properties
            <span className="h-px w-10 bg-navy transition-all group-hover:w-16 group-hover:bg-gold" />
          </a>
        </FadeUp>

        <div className="idx-widget-wrapper mt-14 w-full">
          <IdxWidget />
        </div>

      </div>
    </section>
  );
}
