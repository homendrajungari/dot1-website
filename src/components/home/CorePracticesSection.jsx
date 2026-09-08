import sap from "../../assets/img/sap.png";
import ukg from "../../assets/img/ukg-logo.svg"
import productSuite from "../../assets/img/product-suite.jpeg";
import digitalTransformation from "../../assets/img/digital-transformation.jpeg";
import managementConsulting from "../../assets/img/management-consulting.jpg";
import { Link } from "react-router-dom";


export default function CorePracticesSection() {
    return (
        <section className="py-24 bg-surface-container-low" id="services">
            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                    <div>
                        <span className="font-label-sm text-label-sm uppercase tracking-widest text-corporate-red font-bold">
                            Strategic Offerings
                        </span>
                        <h2 className="font-headline-lg text-headline-lg font-bold text-primary mt-2">
                            Core Practices &amp; Flagship Capabilities
                        </h2>
                        <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-xl">
                            Engineered for seamless ERP integration, digital scalability, and intelligent operational
                            acceleration.
                        </p>
                    </div>
                    <div className="font-label-md text-label-md font-semibold text-corporate-red flex items-center gap-1">
                        Enterprise Solutions
                        <span className="material-symbols-outlined text-[18px]">verified</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* SAP */}
                    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 institutional-shadow overflow-hidden flex flex-col justify-between institutional-shadow-hover transition-all group">
                        <div className="h-44 overflow-hidden relative bg-[#00529b]/10 flex items-center justify-center p-6">
                            <img
                                alt="SAP Practices"
                                className="max-h-24 w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                                src={sap}
                            />
                            <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#00529b]/15 text-[#00529b] text-[11px] font-bold uppercase tracking-wider">
                                Gold Partner
                            </div>
                        </div>
                        <div className="p-8 flex-1 flex flex-col justify-between">
                            <div>
                                <span className="font-label-sm text-label-sm font-semibold text-secondary uppercase tracking-wider">
                                    Enterprise ERP
                                </span>
                                <h3 className="font-headline-lg text-[22px] font-bold text-primary mt-1 group-hover:text-corporate-red transition-colors">
                                    SAP Practices
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                                    Full lifecycle S/4HANA migration, SAP Business Technology Platform (BTP), custom Fiori
                                    applications, and 24/7 Enterprise AMS.
                                </p>
                            </div>
                            <div className="pt-4 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                                <span className="font-label-sm text-label-sm text-outline">Gold Partner Status</span>
                                <Link to="/sap-services" className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                                    arrow_forward
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* UKG — replace the placeholder div below with your actual UKG logo (<img> or SVG import) */}
                    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 institutional-shadow overflow-hidden flex flex-col justify-between institutional-shadow-hover transition-all group">
                        <div className="h-44 overflow-hidden relative bg-[#005151]/10 flex items-center justify-center p-6">
                            <div className="max-h-20 w-auto flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                {/* TODO: swap in the real UKG logo asset */}
                                <img
                                    alt="UKG"
                                    className="max-h-24 w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                                    src={ukg}
                                />
                            </div>
                            <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#005151]/15 text-[#005151] text-[11px] font-bold uppercase tracking-wider">
                                Certified Partner
                            </div>
                        </div>
                        <div className="p-8 flex-1 flex flex-col justify-between">
                            <div>
                                <span className="font-label-sm text-label-sm font-semibold text-secondary uppercase tracking-wider">
                                    Workforce Transformation
                                </span>
                                <h3 className="font-headline-lg text-[22px] font-bold text-primary mt-1 group-hover:text-corporate-red transition-colors">
                                    UKG Services
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                                    Strategic workforce management, HR service delivery, automated compliance tracking, and
                                    complex enterprise payroll integrations.
                                </p>
                            </div>
                            <div className="pt-4 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                                <span className="font-label-sm text-label-sm text-outline">HR Tech Certified</span>
                                <Link to="/ukg-services" className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                                    arrow_forward
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Product Suite */}
                    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 institutional-shadow overflow-hidden flex flex-col justify-between institutional-shadow-hover transition-all group">
                        <div className="h-44 overflow-hidden relative">
                            <img
                                alt="DOT1 Product Suite"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                src={productSuite}
                            />
                            <div className="absolute inset-0 bg-primary/20" />
                        </div>
                        <div className="p-8 flex-1 flex flex-col justify-between">
                            <div>
                                <span className="font-label-sm text-label-sm font-semibold text-secondary uppercase tracking-wider">
                                    Proprietary IP
                                </span>
                                <h3 className="font-headline-lg text-[22px] font-bold text-primary mt-1 group-hover:text-corporate-red transition-colors">
                                    In-house Product Suite
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                                    Over 25+ bolt-ons including SAP GST automation, e-Invoicing, Vendor Portals, and automated
                                    reconciliation frameworks.
                                </p>
                            </div>
                            <div className="pt-4 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                                <span className="font-label-sm text-label-sm text-outline">Accelerators</span>
                                <Link to="/services/product-suite" className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                                    arrow_forward
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Digital Transformation & AI */}
                    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 institutional-shadow overflow-hidden flex flex-col justify-between institutional-shadow-hover transition-all group">
                        <div className="h-44 overflow-hidden relative">
                            <img
                                alt="Digital Transformation & AI"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                src={digitalTransformation}
                            />
                            <div className="absolute inset-0 bg-primary/20" />
                        </div>
                        <div className="p-8 flex-1 flex flex-col justify-between">
                            <div>
                                <span className="font-label-sm text-label-sm font-semibold text-secondary uppercase tracking-wider">
                                    Next-Gen Tech
                                </span>
                                <h3 className="font-headline-lg text-[22px] font-bold text-primary mt-1 group-hover:text-corporate-red transition-colors">
                                    Digital Transformation &amp; AI
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                                    Modern microservices, generative AI integrations, cloud data lakes, and enterprise
                                    automation engineered for agile decisions.
                                </p>
                            </div>
                            <div className="pt-4 mt-4 border-t border-outline-variant/30 flex items-center justify-between">
                                <span className="font-label-sm text-label-sm text-outline">Cloud Native</span>
                                <Link to="/services/digital-transformation" className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                                    arrow_forward
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Management Consulting (spans 2 cols) */}
                    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 institutional-shadow overflow-hidden flex flex-col justify-between institutional-shadow-hover transition-all group md:col-span-2 lg:col-span-2">
                        <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                            <div className="md:col-span-5 h-48 md:h-full relative overflow-hidden">
                                <img
                                    alt="Management Consulting"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    src={managementConsulting}
                                />
                                <div className="absolute inset-0 bg-deep-navy/30" />
                            </div>
                            <div className="md:col-span-7 p-8 flex flex-col justify-between">
                                <div>
                                    <span className="font-label-sm text-label-sm font-semibold text-secondary uppercase tracking-wider">
                                        C-Suite Strategy
                                    </span>
                                    <h3 className="font-headline-lg text-[22px] font-bold text-primary mt-1 group-hover:text-corporate-red transition-colors">
                                        Management Consulting &amp; Advisory
                                    </h3>
                                    <p className="font-body-md text-body-md text-on-surface-variant mt-3">
                                        Leveraging our institutional heritage with Andersen Consulting to guide corporate
                                        restructuring, operational benchmarking, IT governance, and change enablement programs.
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {["Program Governance", "Process Reengineering", "Outcome Realization"].map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2.5 py-1 bg-surface-muted border border-outline-variant text-[12px] font-semibold"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="pt-4 mt-6 border-t border-outline-variant/30 flex items-center justify-between">
                                    <span className="font-label-sm text-label-sm text-outline">Strategic Value Realization</span>
                                    <Link to="/services/management-consulting" className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                                        arrow_forward
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}