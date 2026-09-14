import { IMPACT_MATRIX_ROWS } from "../../data/automobileData";

export default function ImpactMatrixTable() {
    return (
        <section className="space-y-6">
            <div className="space-y-1">
                <span className="font-label-md text-label-md text-corporate-red font-bold tracking-wider uppercase">
                    ADVISE • DELIVER • OPTIMIZE
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                    Automotive Modernization Impact Matrix
                </h2>
            </div>

            <div className="overflow-x-auto rounded-xl border border-outline-variant/80 custom-shadow-ambient bg-surface-container-lowest">
                <table className="w-full min-w-[640px] text-left border-collapse">
                    <thead>
                        <tr className="bg-primary-container text-white">
                            <th className="py-4 px-6 font-label-md text-label-md tracking-wider">
                                FUNCTIONAL AREA
                            </th>
                            <th className="py-4 px-6 font-label-md text-label-md tracking-wider">
                                LEGACY AUTOMOTIVE PAIN POINT
                            </th>
                            <th className="py-4 px-6 font-label-md text-label-md tracking-wider">
                                DOT1 INTERVENTION
                            </th>
                            <th className="py-4 px-6 font-label-md text-label-md tracking-wider">
                                VERIFIED BUSINESS METRIC
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/50 font-body-md text-body-md text-on-surface">
                        {IMPACT_MATRIX_ROWS.map((row) => (
                            <tr
                                key={row.id}
                                className="hover:bg-surface-container-low transition-colors duration-150"
                            >
                                <td className="py-4 px-6 font-semibold text-primary">
                                    {row.area}
                                </td>
                                <td className="py-4 px-6 text-on-surface-variant text-sm">
                                    {row.painPoint}
                                </td>
                                <td className="py-4 px-6 text-sm">{row.intervention}</td>
                                <td className={`py-4 px-6 font-bold text-sm ${row.metricColor}`}>
                                    {row.metric}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}