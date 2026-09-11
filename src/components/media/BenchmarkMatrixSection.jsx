import { BENCHMARK_MATRIX } from "../../data/mediaEntertainmentData";

export default function BenchmarkMatrixSection() {
    return (
        <section className="w-full py-16 lg:py-24 bg-surface-muted border-b border-outline-variant/60">
            <div className="max-w-container-max mx-auto px-6 md:px-12 lg:px-margin-desktop">
                <div className="max-w-3xl mb-12">
                    <span className="font-label-md text-label-md text-corporate-red font-bold uppercase tracking-wider block mb-2">
                        ADVISE | DELIVER | OPTIMIZE
                    </span>
                    <h2 className="font-headline-xl text-3xl md:text-headline-xl text-primary font-bold tracking-tight">
                        Consulting Framework for Legacy Modernization
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                        How DOT1 transforms fragmented media architectures into
                        high-performance consolidated environments.
                    </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-outline-variant/80 bg-surface-container-lowest shadow-sm">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-primary-container text-white border-b border-primary">
                                <th className="py-4 px-6 font-label-md text-xs tracking-wider uppercase">
                                    Media Workflow Domain
                                </th>
                                <th className="py-4 px-6 font-label-md text-xs tracking-wider uppercase">
                                    Legacy Industry Vulnerability
                                </th>
                                <th className="py-4 px-6 font-label-md text-xs tracking-wider uppercase">
                                    DOT1 Modernization Intervention
                                </th>
                                <th className="py-4 px-6 font-label-md text-xs tracking-wider uppercase">
                                    Executive Business Outcome
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/40 text-sm font-body-md text-on-surface-variant">
                            {BENCHMARK_MATRIX.map((row) => (
                                <tr key={row.domain} className="hover:bg-surface-container-low transition-colors">
                                    <td className="py-4 px-6 font-bold text-primary">{row.domain}</td>
                                    <td className="py-4 px-6">{row.vulnerability}</td>
                                    <td className="py-4 px-6 text-primary font-medium">{row.intervention}</td>
                                    <td className="py-4 px-6">
                                        <span className="inline-flex items-center text-emerald-700 font-semibold gap-1">
                                            <span className="material-symbols-outlined text-sm">trending_up</span>
                                            {row.outcome}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}