import useCountUp from "../../hooks/useCountUp";
import { STATS } from "../../data/homeData";

function StatCard({ target, suffix, label, sublabel }) {
  const { count, elementRef } = useCountUp(target);
  return (
    <div
      ref={elementRef}
      className="p-2 md:p-8  rounded-xl bg-surface-muted border border-outline-variant/40 text-center institutional-shadow-hover transition-all"
    >
      <span className=" font-display-lg text-[40px] md:text-display-lg font-bold text-primary block">
        {count}
        <span className="text-corporate-red">{suffix}</span>
      </span>
      <p className="font-headline-lg text-[18px] font-semibold text-primary mt-2">{label}</p>
      <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">{sublabel}</p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-surface-container-lowest">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-label-sm text-label-sm uppercase tracking-widest text-corporate-red font-bold">
            Institutional Milestones
          </p>
          <h2 className="font-headline-lg text-headline-lg font-bold text-primary mt-2">
            Proven Track Record of Global Delivery
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">
            Consistent excellence serving industry champions and multinational enterprises.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}