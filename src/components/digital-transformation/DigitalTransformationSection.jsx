import digital from "../../assets/img/digital.jpeg"

export default function DigitalTransformationSection() {
  return (
    <section
      id="digital-transformation"
      className="w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-14 bg-[#f8fafc] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-red mb-2 font-mono">
              <span className="w-6 h-[2px] bg-brand-red" />
              Pillar 02 • Strategic Business Transformation
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-navy tracking-tight">
              Why Choose DOT1 as Your Digital Transformation Partner?
            </h2>
          </div>
          <div className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-400 bg-white px-3 py-1.5 rounded border border-slate-200 self-start md:self-end">
            EXECUTIVE EXECUTION
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Narrative & credential block */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-body">
                <strong className="text-slate-950 font-bold">DOT1 brings deep domain knowledge</strong> to analyze each organization's operational realities before they initiate transformation. We build the strategic justification for change, de-risk execution, and deliver an integrated experience that transitions conventional operations into agile, automated, 24×7 modern enterprises.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-body">
                Our enterprise architects partner with leadership to formulate comprehensive digital blueprints and execute them with predictable velocity—ensuring verified ROI and strategic agility at every inflection point.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-lg shadow-slate-200/40 relative overflow-hidden group">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-amber-50 rounded-full blur-xl pointer-events-none" />
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="flex-shrink-0 p-3.5 rounded-xl bg-gradient-to-b from-amber-50 to-white border border-amber-200/80 shadow-sm">
                  <img
                    alt="SAP Gold Partner Accredited Logo"
                    className="h-12 w-auto object-contain"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZTfM_zbbKoMHBGvjJ1JqMlqf7xWuJHn3umrhrwRcpCeVRQFBusWtEq_EioavXeIziQSxD_qCsi53-moj9WalZ_vAEnCWgjxowQDtVszfoiRqgNaxL7uZdvIafz4EwQFHibW7OyOiYGahPDjfR3Iu5lGdx7PC_vCyZTp9X_dhyPpUUUT3M016wi_T-CEmXZJJQwIVN7X7x-DcxfNNjO9Kwj_fUi2oZn2dZSL6BdSp0yjBiRAyLUSHFjWYYj-EAiIiN5To"
                  />
                </div>
                <div className="space-y-1">
                  <div className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 bg-amber-100/60 px-2 py-0.5 rounded">
                    Certified Delivery Credential
                  </div>
                  <h3 className="font-extrabold text-brand-navy text-base">Authorized SAP Cloud Partner</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-body">
                    Certified expertise for <strong className="text-slate-900 font-semibold">SAP RISE with S/4HANA</strong> and <strong className="text-slate-900 font-semibold">SAP GROW with S/4HANA</strong> across both public and private cloud environments.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200/80">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Board Alignment</div>
                <div className="text-sm font-bold text-slate-900 mt-1">C-Suite Roadmap Governance</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200/80">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Velocity</div>
                <div className="text-sm font-bold text-slate-900 mt-1">Accelerated Time-to-Value</div>
              </div>
            </div>
          </div>

          {/* Visual column */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-300/80 bg-slate-950 group">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
              <img
                alt="DOT1 Enterprise Digital Transformation and Strategic Roadmap Command Strategy"
                className="w-full h-[360px] sm:h-[460px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
                src={digital}
              />

              <div className="absolute top-5 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <div className="flex items-center gap-2">
                  <span className="hud-backdrop px-3 py-1.5 rounded-md text-[11px] font-bold text-white bg-brand-red/90 border border-red-300/30 shadow">
                    End-to-End Orchestration
                  </span>
                  <span className="hud-backdrop px-3 py-1.5 rounded-md text-[11px] font-bold text-white bg-slate-900/80 border border-white/20 shadow">
                    Business Value Realization
                  </span>
                </div>
              </div>

              <div className="absolute bottom-5 left-5 right-5 z-20 text-white">
                <div className="p-4 rounded-xl hud-backdrop bg-slate-950/75 border border-white/15">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-red-400 font-semibold mb-1">
                    <span>Executive Alignment</span>
                    <span>Strategy • Finance • Technology</span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium leading-snug text-slate-100">
                    Strategic Roadmapping: Unifying board-level strategy, finance governance, and enterprise IT infrastructure.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}