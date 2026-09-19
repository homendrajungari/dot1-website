import PrivacyArticleWrapper from "./PrivacyArticleWrapper";

export default function PrivacyArticles() {
    return (
        <section className="lg:col-span-8 space-y-6">
            <PrivacyArticleWrapper
                id="proprietary-disclosure"
                number="01"
                sectionLabel="Section 1.0"
                title="Proprietary & Confidential Information"
            >
                <p>
                    The information contained herein is considered proprietary and confidential information of{" "}
                    <strong className="text-primary-container font-semibold">DOT1 Solutions Private Limited ("DOT1")</strong>,
                    and its release would offer substantial benefit to competitors offering similar services.
                </p>

                <p>
                    This material includes descriptions of methodologies and concepts derived through substantial
                    research and development efforts undertaken by DOT1.
                </p>

                <div className="rounded-xl bg-red-50/60 border border-red-200/70 p-4 sm:p-5 flex items-start gap-3.5 my-4">
                    <span className="material-symbols-outlined text-corporate-red text-xl shrink-0 mt-0.5">block</span>
                    <div className="text-sm text-red-950 leading-relaxed font-medium">
                        <span className="font-bold block text-corporate-red mb-0.5 uppercase tracking-wide text-xs">
                            Evaluation Restriction Notice
                        </span>
                        Therefore, the use or release of the information contained in this document for purposes
                        other than an evaluation of its contents as a basis for contract award is prohibited.
                    </div>
                </div>
            </PrivacyArticleWrapper>

            <PrivacyArticleWrapper
                id="reproduction-destruction"
                number="02"
                sectionLabel="Section 2.0"
                title="Reproduction, Transmission & Document Retention"
            >
                <p>
                    No part of this document may be reproduced by any means or transmitted without the prior
                    written permission of DOT1 except with respect to copies made or transmitted internally by
                    you for the purpose of evaluating this document.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-3 pt-1">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                            <span className="material-symbols-outlined text-slate-500 text-lg">inventory_2</span>
                            Accompanying Copies
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                            Applies to all copies of this document (or any portion hereof) and any accompanying
                            electronic copies.
                        </p>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                            <span className="material-symbols-outlined text-slate-500 text-lg">delete_sweep</span>
                            Evaluation Conclusion
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                            Must be returned to DOT1 or, at DOT1's option, destroyed at the end of the proposal
                            evaluation period if DOT1 is not selected.
                        </p>
                    </div>
                </div>

                <p className="text-sm text-slate-600 italic bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                    All copies of this document (or any portion hereof) and any accompanying electronic copies
                    should be returned to DOT1 or, at DOT1's option, destroyed at the end of the proposal
                    evaluation period if DOT1 is not selected.
                </p>
            </PrivacyArticleWrapper>

            <PrivacyArticleWrapper
                id="exclusive-submission"
                number="03"
                sectionLabel="Section 3.0"
                title="Exclusive Corporate Responsibility"
            >
                <p className="text-lg font-medium text-on-surface">
                    This proposal is being submitted only by <strong className="text-primary-container">DOT1 Solutions Pvt. Ltd.</strong>,
                    which is solely responsible for its contents.
                </p>

                <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary shrink-0">
                            <span className="material-symbols-outlined text-xl">corporate_fare</span>
                        </div>
                        <div>
                            <div className="text-xs font-mono uppercase tracking-wider text-slate-400">Corporate Originating Entity</div>
                            <div className="text-sm font-bold text-primary-container">DOT1 Solutions Private Limited</div>
                        </div>
                    </div>

                    <div className="text-xs font-mono text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 self-start sm:self-auto">
                        CIN: U72900MH2014PTC259657
                    </div>
                </div>
            </PrivacyArticleWrapper>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="material-symbols-outlined text-slate-400 text-lg shrink-0">info</span>
                    <span>For inquiries regarding disclosure clearance or NDA extensions, contact the Corporate Legal Secretariat.</span>
                </div>

                <a href="mailto:info@dot1.in?subject=Proprietary%20Clearance%20Inquiry%20-%20DOT1%20Solutions"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-container hover:text-corporate-red transition-colors shrink-0"
                >
                    Contact Secretariat
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
            </div>
        </section >
    );
}