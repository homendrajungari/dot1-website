import { IMPACT_MATRIX } from "../../data/othersData";

export default function OthersImpactMatrix() {
    return (
        <section className="my-16">
            <div className="mb-8">
                <span className="font-label-md text-label-md text-corporate-red uppercase font-bold tracking-widest block mb-2">
                    QUANTIFIABLE OUTCOMES
                </span>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary font-bold tracking-tight">
                    Cross-Sector Infrastructure Impact Matrix
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-2">
                    Rigorous benchmarking comparing legacy structural bottlenecks
                    against DOT1 engineering interventions and independently verified
                    executive metrics.
                </p>
            </div>

            <div className="w-full overflow-x-auto rounded border border-outline-variant shadow-sm bg-surface-container-lowest">
                <table className="w-full min-w-[900px] text-left border-collapse">
                    <thead>
                        <tr className="bg-primary text-white font-label-md text-label-md uppercase tracking-wider">
                            <th className="py-4 px-6 border-b border-primary-container" scope="col">
                                Functional Area
                            </th>
                            <th className="py-4 px-6 border-b border-primary-container" scope="col">
                                Legacy Industry Pain Point
                            </th>
                            <th className="py-4 px-6 border-b border-primary-container" scope="col">
                                DOT1 Strategic Intervention
                            </th>
                            <th className="py-4 px-6 border-b border-primary-container" scope="col">
                                Verified Business Metric
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant font-body-md text-body-md text-on-surface">
                        {IMPACT_MATRIX.map((row) => (
                            <tr key={row.area} className="hover:bg-surface-muted transition-colors">
                                <td className="py-5 px-6 font-semibold text-primary align-top">
                                    {row.area}
                                    <span className="block font-label-sm text-label-sm text-outline font-normal mt-0.5">
                                        {row.client}
                                    </span>
                                </td>
                                <td className="py-5 px-6 text-on-surface-variant align-top">
                                    {row.painPoint}
                                </td>
                                <td className="py-5 px-6 text-on-surface-variant align-top">
                                    {row.intervention}
                                </td>
                                <td className="py-5 px-6 font-semibold text-primary align-top">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface-container text-primary font-label-sm text-label-sm rounded font-bold">
                                        <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                                        {row.metric}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}