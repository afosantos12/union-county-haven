import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": "https://www.michelledavidrealtygroup.com/#organization",
      "name": "Michelle David Realty Group",
      "url": "https://www.michelledavidrealtygroup.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.michelledavidrealtygroup.com/og-image.png",
      },
      "telephone": "+19082083775",
      "email": "michelle@michelledavidgroup.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "632 Boulevard",
        "addressLocality": "Kenilworth",
        "addressRegion": "NJ",
        "postalCode": "07033",
        "addressCountry": "US",
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 40.6776,
        "longitude": -74.2946,
      },
      "areaServed": [
        { "@type": "City", "name": "Westfield", "containedInPlace": { "@type": "State", "name": "New Jersey" } },
        { "@type": "City", "name": "Summit", "containedInPlace": { "@type": "State", "name": "New Jersey" } },
        { "@type": "City", "name": "Cranford", "containedInPlace": { "@type": "State", "name": "New Jersey" } },
        { "@type": "City", "name": "Kenilworth", "containedInPlace": { "@type": "State", "name": "New Jersey" } },
        { "@type": "AdministrativeArea", "name": "Union County", "containedInPlace": { "@type": "State", "name": "New Jersey" } },
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5",
        "bestRating": "5",
        "worstRating": "1",
        "reviewCount": "4",
      },
      "review": [
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Adem Kajosaj" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5" },
          "reviewBody": "Michelle and her team were exceptional. Their knowledge of Union County neighborhoods is unmatched.",
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Alfredo Salazar Jr" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5" },
          "reviewBody": "Outstanding service from start to finish. Highly recommend Michelle David Realty Group.",
        },
      ],
      "priceRange": "$$$",
      "openingHours": "Mo-Su 09:00-19:00",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.michelledavidrealtygroup.com/#website",
      "url": "https://www.michelledavidrealtygroup.com",
      "name": "Michelle David Realty Group",
      "description": "Boutique real estate brokerage serving Union County, New Jersey — Westfield, Summit, Cranford, Kenilworth and beyond.",
      "publisher": { "@id": "https://www.michelledavidrealtygroup.com/#organization" },
    },
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Michelle David Realty Group | Union County NJ Real Estate" },
      { name: "description", content: "Boutique real estate brokerage in Kenilworth, NJ serving Westfield, Summit, Cranford, Kenilworth and all of Union County. Call (908) 208-3775." },
      { name: "author", content: "Michelle David Realty Group" },
      { property: "og:title", content: "Michelle David Realty Group" },
      { property: "og:description", content: "Boutique luxury real estate in Union County, New Jersey." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Michelle David Realty Group" },
      { name: "twitter:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>
      <body>
        {/* Hidden forms for Netlify's build-time form detection */}
        <form name="contact" data-netlify="true" hidden>
          <input name="name" /><input name="phone" /><input name="email" /><input name="message" />
        </form>
        <form name="listing-inquiry" data-netlify="true" hidden>
          <input name="name" /><input name="phone" /><input name="email" /><input name="property" /><input name="message" />
        </form>
        <form name="valuation" data-netlify="true" hidden>
          <input name="address" /><input name="name" /><input name="phone" /><input name="email" />
        </form>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
