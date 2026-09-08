export default function MissionVisionSection() {
  return (
    <section className="py-20 bg-surface-container-lowest border-t border-outline-variant/40">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 md:p-12 rounded-xl bg-surface-muted border border-outline-variant/40">
            <span className="font-label-sm text-label-sm font-bold text-corporate-red uppercase tracking-wider">
              Strategic Vision
            </span>
            <h3 className="font-headline-lg text-[26px] font-bold text-primary mt-2">Connecting the Dots</h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">
              To be the most trusted technology advisory and delivery partner globally, connecting the dots
              across people, processes, and technology to unlock lasting enterprise value.
            </p>
          </div>
          <div className="p-8 md:p-12 rounded-xl bg-surface-muted border border-outline-variant/40">
            <span className="font-label-sm text-label-sm font-bold text-corporate-red uppercase tracking-wider">
              Our Purpose
            </span>
            <h3 className="font-headline-lg text-[26px] font-bold text-primary mt-2">
              Outcome-Based Delivery
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">
              Delivering outcome-based business solutions combining deep industry expertise, cutting-edge
              software engineering, and pragmatic execution that stands the test of time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}