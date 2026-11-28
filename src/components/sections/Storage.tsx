import { STORAGE } from "@/lib/data";
import { IconCard, SectionHeading } from "../ui";

export function Storage({ title = "Secure storage for every need" }: { title?: string }) {
  return (
    <section id="storage" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Storage solutions"
          title={title}
          text="Gated, CCTV-monitored yards and warehouses, from overnight holding to long-term racking."
        />
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {STORAGE.map((s) => (
            <IconCard key={s.name} icon={s.icon} title={s.name} text={s.desc} cta="Enquire" />
          ))}
        </div>
      </div>
    </section>
  );
}
