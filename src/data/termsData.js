// Single source of truth for both the mobile quick-nav pills and the
// desktop sidebar TOC — they point at the same 11 anchors, just with
// different label lengths for the available space.
export const QUICK_NAV = [
    { id: "term-1", number: "01", mobileLabel: "1. IP Rights", desktopLabel: "Intellectual Property" },
    { id: "term-2", number: "02", mobileLabel: "2. Confidentiality", desktopLabel: "Confidential Information" },
    { id: "term-3", number: "03", mobileLabel: "3. Indemnity", desktopLabel: "Indemnity" },
    { id: "term-4", number: "04", mobileLabel: "4. Anti-Bribery", desktopLabel: "Anti-Bribery & Ethics" },
    { id: "term-5", number: "05", mobileLabel: "5. Warranties", desktopLabel: "Representation & Warranties" },
    { id: "term-6", number: "06", mobileLabel: "6. Notices", desktopLabel: "Notices" },
    { id: "term-7", number: "07", mobileLabel: "7. Termination", desktopLabel: "Termination" },
    { id: "term-8", number: "08", mobileLabel: "8. Force Majeure", desktopLabel: "Force Majeure" },
    { id: "term-9", number: "09", mobileLabel: "9. Independent", desktopLabel: "Independent Entities" },
    { id: "term-10", number: "10", mobileLabel: "10. Arbitration", desktopLabel: "Dispute Resolution" },
    { id: "term-11", number: "11", mobileLabel: "11. Other Terms", desktopLabel: "Other Terms & Provisions" },
];

export const INDEMNITY_ITEMS = [
    { icon: "verified_user", text: "Any material breach of representations, warranties, or covenants set forth in this Agreement." },
    { icon: "warning", text: "Gross negligence, willful misconduct, or non-compliance with applicable statutory labor & tax regulations." },
];

export const WARRANTY_ITEMS = [
    { title: "Duly Organized", text: "It is duly organized, validly existing, and in good standing under the laws of the Republic of India." },
    { title: "Corporate Authority", text: "It has full power, authority, and requisite corporate authorization to execute, deliver, and perform this Agreement." },
    { title: "Statutory Compliance", text: "It holds all required registrations, licenses, and permits required to perform its obligations without violation of external laws." },
];

export const TERMINATION_CLAUSES = [
    { code: "7.1", label: "For Cause", text: "Upon thirty (30) days' prior written notice in the event of material breach by the other Party, provided the breaching Party fails to remedy such breach within the said 30-day cure period." },
    { code: "7.2", label: "Insolvency", text: "Immediately if the other Party enters into bankruptcy, judicial liquidation, composition with creditors, or becomes insolvent." },
    { code: "7.3", label: "For Convenience", text: "By providing sixty (60) days' advance written notice, subject to settlement of all accrued billable milestones and uncancelable third-party commitments." },
];

export const NOTICE_METHODS = [
    "When delivered personally with written acknowledgment of receipt;",
    "When dispatched by nationally recognized overnight courier or registered mail with return receipt requested;",
    "When sent via electronic mail to the designated authorized executive representative, with proof of non-bounce delivery confirmed.",
];

// tagClass carries only the *varying* part of the tag styling — the first
// item is emphasized (font-semibold + brand red), the rest are neutral.
export const OTHER_TERMS_ITEMS = [
    { title: "Governing Law & Jurisdiction", text: "This Agreement is governed by the laws of India. Subject to arbitration, the courts at Bengaluru have exclusive jurisdiction.", tag: "Bengaluru Courts Exclusive", tagClass: "text-corporate-red font-semibold" },
    { title: "Assignment", text: "Neither Party may assign or transfer rights or obligations under this Agreement without the prior written consent of the other Party.", tag: "Non-Transferable", tagClass: "text-outline" },
    { title: "Waiver", text: "Failure or delay by either Party to enforce any right or provision will not operate as a waiver of that or any other subsequent right.", tag: "Strict Reservation", tagClass: "text-outline" },
    { title: "Severability", text: "If any provision is held invalid or unenforceable, the remaining provisions will continue in full force and effect without impairment.", tag: "Doctrine of Severance", tagClass: "text-outline" },
    { title: "Entire Agreement", text: "This Agreement constitutes the entire agreement between the Parties with respect to the subject matter and supersedes all prior discussions.", tag: "Master Instrument", tagClass: "text-outline" },
    { title: "Amendment", text: "No amendment, change, or modification of this Agreement shall be valid unless executed in writing and signed by both authorized signatories.", tag: "Written Protocol Required", tagClass: "text-outline" },
];