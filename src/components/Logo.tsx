import Link from "next/link";
import { SITE } from "@/lib/site";
import { Icon } from "./Icon";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} home`}
      className={`flex items-center gap-2.5 font-display text-[1.35rem] font-bold ${light ? "text-white" : "text-navy-900"}`}
    >
      <span className="grid size-9.5 place-items-center rounded-lg bg-accent text-white">
        <Icon name="truck" size={22} />
      </span>
      <span>
        Haul<b className="text-accent">ix</b>
      </span>
    </Link>
  );
}
