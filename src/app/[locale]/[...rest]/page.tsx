import { notFound } from "next/navigation";

/**
 * Any unknown path under a locale (e.g. /nl/onbekend) lands here and
 * renders the localized not-found page inside the site layout.
 */
export default function CatchAllPage() {
  notFound();
}
