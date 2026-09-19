export default function SecretariatCallout() {
    return (
        <div className="rounded-xl border border-outline-variant bg-linear-to-br from-surface-container-lowest to-surface-muted p-8 shadow-[0px_4px_20px_rgba(15,31,61,0.05)]">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-corporate-red"></span>
                        <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline">
                            Statutory &amp; Corporate Seat
                        </span>
                    </div>
                    <h3 className="font-headline-lg text-headline-lg text-primary font-bold text-xl">
                        DOT1 Solutions Corporate Secretariat
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant text-sm max-w-xl">
                        Accord Classic, A-wing, 5th Floor, Jay Coach Junction, Western Express Hwy, Goregaon East,
                        Mumbai, Maharashtra 400063.
                        <br />
                        Legal Seat &amp; Arbitration Venue: Bengaluru, Karnataka, India.
                    </p>
                </div>

                <div className="shrink-0 flex flex-col gap-2 w-full md:w-auto">

                    <a href="mailto:info@dot1.in"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm text-center"
                    >
                        <span className="material-symbols-outlined text-[18px]">outgoing_mail</span>
                        Dispatch Legal Notice
                    </a>
                    <span className="text-center font-label-sm text-label-sm text-outline">Direct: info@dot1.in</span>
                </div>
            </div>
        </div >
    );
}