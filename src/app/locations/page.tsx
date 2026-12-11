import type { Metadata } from "next";
import { Locations } from "@/components/sections/Locations";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Locations",
  description: "Explore Haulix freight depots in Adelaide, Melbourne, Sydney, Canberra, Brisbane and Perth.",
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        crumb="Locations"
        title="Our Locations"
        text="Find your local Haulix freight depot."
      />
      <Locations />
    </>
  );
}
