"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function LocationsRedirect() {
  const router = useRouter();

  useEffect(() => {
    function redirectFromLocationsHash() {
      if (window.location.pathname === "/" && window.location.hash === "#locations") {
        router.replace("/locations");
      }
    }

    redirectFromLocationsHash();
    window.addEventListener("hashchange", redirectFromLocationsHash);
    return () => window.removeEventListener("hashchange", redirectFromLocationsHash);
  }, [router]);

  return null;
}
