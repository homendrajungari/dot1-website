export default function CtaBandSection() {
    return (
        <section className="w-full bg-primary-container py-16 text-white border-t border-outline-variant/20">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-2xl">
                    <span className="font-label-md text-label-md text-secondary-fixed uppercase tracking-wider font-semibold block mb-2">
                        Ready for Next-Gen Transformation?
                    </span>
                    <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-white mb-2">
                        Schedule an SAP S/4HANA Readiness Assessment
                    </h2>
                    <p className="font-body-md text-body-md text-on-primary-container">
                        Our certified architects evaluate your existing ECC footprint, custom code complexity, and data
                        readiness in a 2-week structured advisory sprint.
                    </p>
                </div>
                <div className="shrink-0 flex items-center gap-4">

                    <a className="px-8 py-4 bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md font-bold rounded shadow-md hover:bg-secondary-fixed-dim transition-all"
                        href="#contact"
                    >
                        Request Architecture Session
                    </a>
                </div>
            </div>
        </section >
    );
}