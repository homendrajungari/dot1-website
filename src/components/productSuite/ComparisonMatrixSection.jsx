import { COMPARISON_ROWS } from "../../data/productSuiteData";

export default function ComparisonMatrixSection() {
    return (
        <section className="w-full bg-surface-muted py-16 md:py-20 border-t border-b border-outline-variant">
            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
                <div className="max-w-2xl mb-8">
                    <span className="font-label-sm text-label-sm text-outline uppercase font-semibold">
                        Comparative Analysis
                    </span>
                    <h3 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                        Engineered Beyond Monolithic Constraints
                    </h3>
                </div>

                <div className="overflow-x-auto bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm">
                    <table className="w-full text-left border-collapse min-w-[640px]">
                        <thead>
                            <tr className="bg-primary text-on-primary">
                                <th className="py-4 px-6 font-label-md text-label-md font-bold uppercase">
                                    Strategic Capability
                                </th>
                                <th className="py-4 px-6 font-label-md text-label-md font-bold uppercase">
                                    Legacy Point Solutions
                                </th>
                                <th className="py-4 px-6 font-label-md text-label-md font-bold uppercase text-secondary-fixed">
                                    DOT1 Product Architecture
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant text-body-md font-body-md text-on-surface">
                            {COMPARISON_ROWS.map((row) => (
                                <tr key={row.capability} className="hover:bg-surface-muted/50 transition-colors">
                                    <td className="py-4 px-6 font-semibold">{row.capability}</td>
                                    <td className="py-4 px-6 text-on-surface-variant">{row.legacy}</td>
                                    <td className="py-4 px-6 font-medium text-corporate-red">{row.dot1}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}