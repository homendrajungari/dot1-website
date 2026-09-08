export default function SapPartnerBanner() {
    return (
        <section className="py-12 bg-surface-container-low border-b border-outline-variant/40">
            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
                <div className="bg-surface-container-lowest p-6 md:p-10 rounded-xl border border-outline-variant/60 institutional-shadow flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                        <div className="shrink-0 p-2 rounded-xl bg-white border border-outline-variant/30 flex items-center justify-center shadow-sm">
                            <img
                                alt="SAP Gold Partner"
                                className="h-16 md:h-20 w-auto object-contain"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVnKkc4uAn5oBIzkVJYPidk9-4lcZ6rC4_OmfuLKarCIDvOZBnwxMckKS2EmXAWlwQEALsvM1dcljFJHW7co59blN_vrp5-GvhX-JoNJTtZF8587q9QmbrH_Or3zNgIApOix0JsDmacRh_0mhXPRQG6bgAUyPb9RkW5A3MHtvD9g5sCCMxje181YUDSH3B-bh-ImEPZnkXMU9oymQqA_jWnCjB2LJMpbCiGafBptQVuEyjhgWpgftPua-Jnm0ohyukiLA"
                            />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="font-label-sm text-label-sm font-bold text-corporate-red tracking-wider uppercase">
                                    Strategic Alliance
                                </span>
                                <span className="text-outline">•</span>
                                <span className="font-label-sm text-label-sm text-on-surface-variant">Global Authorization</span>
                            </div>
                            <h2 className="font-headline-lg text-headline-lg font-bold text-primary mt-1">
                                Certified SAP Gold Partner
                            </h2>
                            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-1">
                                Delivering enterprise transformation powered by SAP solutions, S/4HANA migration, BTP
                                extensions, and continuous optimization.
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5 lg:justify-end">
                        {["S/4HANA Cloud", "BTP Integration", "Enterprise AMS", "Managed Bolt-ons"].map((tag) => (
                            <span
                                key={tag}
                                className="px-3.5 py-1.5 rounded-full bg-surface-muted border border-outline-variant font-label-sm text-label-sm font-semibold text-primary"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}