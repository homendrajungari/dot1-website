import { RETAIL_MATRIX } from "../../data/retailData";

export default function RetailImpactMatrixSection() {
    return (
        <section className="w-full px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto mb-20">
            <div className="mb-8">
                <span className="text-retail-red font-bold text-xs uppercase tracking-widest block mb-1">
                    Advise • Deliver • Optimize
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-retail-navy font-display">
                    Retail Modernization Impact Matrix
                </h2>
            </div>

            <div className="w-full overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs border-collapse min-w-[640px]">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-retail-navy font-bold uppercase tracking-wider">
                            <th className="py-4 px-6">Functional Area</th>
                            <th className="py-4 px-6">Legacy Retail Pain Point</th>
                            <th className="py-4 px-6">DOT1 Intervention</th>
                            <th className="py-4 px-6">Verified Business Metric</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                        {RETAIL_MATRIX.map((row) => (
                            <tr key={row.domain} className="hover:bg-slate-50/80 transition-colors">
                                <td className="py-4 px-6 font-bold text-retail-navy">{row.domain}</td>
                                <td className="py-4 px-6">{row.painPoint}</td>
                                <td className="py-4 px-6">{row.intervention}</td>
                                <td className={`py-4 px-6 font-semibold ${row.metricClass}`}>{row.metric}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}