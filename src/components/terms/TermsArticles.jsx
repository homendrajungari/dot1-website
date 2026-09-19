import ArticleWrapper from "./ArticleWrapper";
import SecretariatCallout from "./SecretariatCallout";
import {
    INDEMNITY_ITEMS,
    WARRANTY_ITEMS,
    TERMINATION_CLAUSES,
    NOTICE_METHODS,
    OTHER_TERMS_ITEMS,
} from "../../data/termsData";

export default function TermsArticles() {
    return (
        <section className="lg:col-span-8 space-y-8">
            <ArticleWrapper id="term-1" number="01" title="Intellectual Property Rights">
                <p className="leading-relaxed">
                    All rights, titles, and interests in and to all intellectual property, including without
                    limitation, patents, copyrights, trademarks, service marks, trade secrets, know-how, and
                    proprietary or licensed software, tools, templates, processes, and methodologies used or
                    developed by DOT1 Solutions (or its licensors) prior to or independently of this engagement,
                    shall remain the sole and exclusive property of DOT1 Solutions.
                </p>
                <div className="p-4 rounded-lg bg-surface-muted border-l-4 border-primary">
                    <p className="font-medium text-primary text-sm leading-relaxed">
                        Neither Party shall reverse engineer, decompile, disassemble, or attempt to derive the
                        source code of any proprietary software, algorithm, or security module of the other Party.
                        In the event of contract cessation or expiry, all combined usages shall immediately cease.
                    </p>
                </div>
            </ArticleWrapper>

            <ArticleWrapper id="term-2" number="02" title="Confidential Information">
                <p className="leading-relaxed">
                    Each Party agrees that all business plans, customer data, technical blueprints, financial
                    records, pricing, and proprietary information disclosed under this Agreement shall be held in
                    strict confidence and protected using the same degree of care (and in no event less than
                    reasonable care) that it uses for its own confidential materials.
                </p>
                <p className="leading-relaxed">
                    Confidential Information shall not be disclosed to any third party without prior written
                    consent, except to employees, professional advisors, and authorized subcontractors who need
                    to know such information for the performance of this Agreement and are bound by
                    confidentiality obligations at least as restrictive as those contained herein.
                </p>
                <div className="flex items-center gap-2 text-sm text-outline border-t border-outline-variant/60 pt-3">
                    <span className="material-symbols-outlined text-[16px] text-corporate-red">shield</span>
                    <span>
                        This obligation survives perpetually and complies with the Information Technology Act,
                        2000 and relevant statutory data protection rules.
                    </span>
                </div>
            </ArticleWrapper>

            <ArticleWrapper id="term-3" number="03" title="Indemnity">
                <p className="leading-relaxed">
                    Each Party agrees to defend, indemnify, and hold harmless the other Party, its directors,
                    officers, employees, and agents from and against any and all claims, liabilities, losses,
                    damages, costs, and expenses (including reasonable legal fees) arising directly out of:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none pl-0 my-4">
                    {INDEMNITY_ITEMS.map((item) => (
                        <li
                            key={item.icon}
                            className="p-3.5 rounded-lg bg-surface-muted border border-outline-variant flex items-start gap-2.5"
                        >
                            <span className="material-symbols-outlined text-corporate-red text-[18px] shrink-0 mt-0.5">
                                {item.icon}
                            </span>
                            <span className="text-sm">{item.text}</span>
                        </li>
                    ))}
                </ul>
            </ArticleWrapper>

            <ArticleWrapper
                id="term-4"
                number="04"
                title="Prohibition of Unauthorised Payment (Anti-Bribery & Ethics)"
            >
                <p className="leading-relaxed">
                    DOT1 Solutions adheres strictly to zero-tolerance policies regarding bribery, kickbacks,
                    extortion, and unlawful inducements. The Client and DOT1 warrant that neither they nor any
                    of their affiliates, officers, or agents have offered, promised, given, or agreed to give any
                    improper payment, gift, or consideration to influence the award or execution of this
                    Agreement.
                </p>
                <div className="p-4 rounded-lg bg-error-container/20 border border-error/30 text-on-surface">
                    <p className="text-sm font-semibold text-error mb-1 flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[18px]">policy</span>
                        Statutory Violation Trigger
                    </p>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Any breach of this clause gives the non-defaulting party the right to immediately terminate
                        the Agreement with zero liability, without prejudice to any criminal or civil actions under
                        the Prevention of Corruption Act, 1988 or international anti-bribery statutes.
                    </p>
                </div>
            </ArticleWrapper>

            <ArticleWrapper id="term-5" number="05" title="Representation and Warranties">
                <p className="leading-relaxed">Each Party represents and warrants to the other that:</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {WARRANTY_ITEMS.map((item) => (
                        <div key={item.title} className="p-4 rounded-lg bg-surface-muted border border-outline-variant">
                            <div className="font-label-md text-label-md text-primary font-bold mb-1">{item.title}</div>
                            <div className="text-xs sm:text-sm text-on-surface-variant">{item.text}</div>
                        </div>
                    ))}
                </div>
            </ArticleWrapper>

            <ArticleWrapper id="term-6" number="06" title="Notices">
                <p className="leading-relaxed">
                    Any notice, request, demand, or other communication required or permitted under this
                    Agreement shall be in writing and shall be deemed duly given:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm">
                    {NOTICE_METHODS.map((text) => (
                        <li key={text}>{text}</li>
                    ))}
                </ul>
            </ArticleWrapper>

            <ArticleWrapper id="term-7" number="07" title="Termination">
                <p className="leading-relaxed">Either Party may terminate this Agreement:</p>
                <div className="space-y-3">
                    {TERMINATION_CLAUSES.map((clause) => (
                        <div
                            key={clause.code}
                            className="p-3.5 rounded-lg bg-surface-muted border border-outline-variant flex items-start gap-3"
                        >
                            <span className="font-bold text-primary font-mono text-sm shrink-0">{clause.code}</span>
                            <span className="text-sm">
                                <strong>{clause.label}:</strong> {clause.text}
                            </span>
                        </div>
                    ))}
                </div>
            </ArticleWrapper>

            <ArticleWrapper id="term-8" number="08" title="Force Majeure">
                <p className="leading-relaxed">
                    Neither Party shall be held liable for failure or delay in performing its contractual
                    obligations (excluding payment commitments) if such failure or delay arises out of causes
                    beyond its reasonable control, including but not limited to acts of God, war, acts of
                    terrorism, civil unrest, fires, earthquakes, floods, pandemics, or government-imposed
                    embargoes.
                </p>
                <p className="text-sm text-outline">
                    If an event of Force Majeure continues for a period exceeding thirty (30) consecutive days,
                    either Party may terminate the affected Statement of Work upon written notice.
                </p>
            </ArticleWrapper>

            <ArticleWrapper id="term-9" number="09" title="Independent Entities and Business Relationship">
                <p className="leading-relaxed">
                    The relationship between DOT1 Solutions and the Client is strictly that of independent
                    corporate contracting parties on a principal-to-principal basis. Nothing contained in this
                    Agreement or any Statement of Work shall be construed to create any partnership, joint
                    venture, agency, franchise, or employer-employee relationship.
                </p>
                <p className="leading-relaxed">
                    Neither Party has any right, authority, or agency to assume or create any obligation,
                    representation, or liability on behalf of the other Party.
                </p>
            </ArticleWrapper>

            <ArticleWrapper id="term-10" number="10" title="Dispute Resolution & Arbitration">
                <p className="leading-relaxed">
                    Any dispute, controversy, or claim arising out of or relating to this Agreement, its breach,
                    termination, or invalidity, shall first be referred to executive mediation between designated
                    Managing Directors.
                </p>
                <div className="p-4 rounded-lg bg-surface-muted border border-outline-variant space-y-2">
                    <div className="flex items-center gap-2 font-label-md text-label-md text-primary font-bold">
                        <span className="material-symbols-outlined text-[20px] text-corporate-red">balance</span>
                        Statutory Arbitration Forum
                    </div>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                        Failing resolution within thirty (30) days, the dispute shall be finally settled under the
                        provisions of the <strong>Arbitration and Conciliation Act, 1996</strong> (as amended). The
                        tribunal shall consist of a sole arbitrator appointed by mutual consent. The seat and venue
                        of arbitration shall be <strong>Bengaluru, India</strong>, and the language of proceedings
                        shall be English.
                    </p>
                </div>
            </ArticleWrapper>

            <ArticleWrapper id="term-11" number="11" title="Other Terms and Conditions">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    {OTHER_TERMS_ITEMS.map((item) => (
                        <div
                            key={item.title}
                            className="p-4 rounded-lg bg-surface-muted border border-outline-variant flex flex-col justify-between"
                        >
                            <div>
                                <div className="font-label-md text-label-md text-primary font-bold mb-1">{item.title}</div>
                                <p className="text-sm text-on-surface-variant leading-relaxed">{item.text}</p>
                            </div>
                            <div className={`mt-3 text-xs uppercase tracking-wider ${item.tagClass}`}>
                                {item.tag}
                            </div>
                        </div>
                    ))}
                </div>
            </ArticleWrapper>

            <SecretariatCallout />
        </section>
    );
}