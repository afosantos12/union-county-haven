import { useCallback, useEffect, useRef } from "react";
import type { ListingData } from "./ListingModal";

function stripLeadingCommas(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Text | null;
  while ((node = walker.nextNode() as Text | null)) {
    if (node.textContent?.match(/^,\s+/)) {
      node.textContent = node.textContent.replace(/^,\s+/, "");
    }
  }
}

function extractPhotos(root: Element): string[] {
  const imgs = Array.from(root.querySelectorAll<HTMLImageElement>("img"));
  return imgs
    .map((img) => img.src || img.getAttribute("src") || "")
    .filter((src) => src.length > 0 && !src.includes("placeholder") && !src.includes("blank"));
}

export function useIdxClickInterceptor(
  containerRef: React.RefObject<HTMLDivElement | null>,
  onListingClick: (data: ListingData) => void
) {
  const observerRef = useRef<MutationObserver | null>(null);

  const attachInterceptors = useCallback(
    (root: HTMLElement) => {
      stripLeadingCommas(root);

      const links = root.querySelectorAll<HTMLAnchorElement>('a[href*="/idx/details/"]');

      links.forEach((link) => {
        if (link.dataset.mdrIntercepted) return;
        link.dataset.mdrIntercepted = "1";

        link.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();

          // Walk up to find the card container
          const card =
            link.closest(".IDX-showcaseColumn") ||
            link.closest("td") ||
            link.parentElement;

          const photos = card ? extractPhotos(card) : [];
          if (photos.length === 0) {
            const img = link.querySelector("img");
            if (img?.src) photos.push(img.src);
          }

          const addressEl =
            card?.querySelector(".IDX-showcaseAddress") ??
            card?.querySelector('[class*="Address"]');
          const address = addressEl?.textContent?.trim() ?? "";

          const cityEl =
            card?.querySelector(".IDX-showcaseCity") ??
            card?.querySelector('[class*="City"]');
          const city = cityEl?.textContent?.trim() ?? "";

          const priceEl =
            card?.querySelector(".IDX-showcasePrice") ??
            card?.querySelector('[class*="Price"]');
          const price = priceEl?.textContent?.trim() ?? "";

          onListingClick({ photos, address, city, price, detailUrl: link.href });
        });
      });
    },
    [onListingClick]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Attach to any links already in the DOM
    attachInterceptors(container);

    // Watch for IDX script injecting new card HTML
    observerRef.current = new MutationObserver(() => {
      attachInterceptors(container);
    });

    observerRef.current.observe(container, { childList: true, subtree: true });

    return () => {
      observerRef.current?.disconnect();
    };
  }, [containerRef, attachInterceptors]);
}
