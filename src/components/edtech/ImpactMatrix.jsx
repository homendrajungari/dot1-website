export default function ImpactMatrix({ data }) {
    return (
        <section className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-sm space-y-8">
            <div className="space-y-2">
                <div className="text-xs font-bold tracking-widest text-corporate-red uppercase">
                    {data.eyebrow}
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-edtech-navy-850 tracking-tight">
                    {data.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base">{data.description}</p>
            </div>

            {/* overflow-x-auto + min-w-[700px] forces horizontal scroll on mobile instead of column collapse */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                        <tr className="border-b-2 border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50">
                            {data.columns.map((col) => (
                                <th key={col} className="py-3.5 px-4">
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                        {data.rows.map((row) => (
                            <tr key={row.area} className="hover:bg-slate-50/60 transition-colors">
                                <td className="py-4 px-4 font-bold text-edtech-navy-850">
                                    {row.area}
                                </td>
                                <td className="py-4 px-4 text-slate-600">{row.painPoint}</td>
                                <td className="py-4 px-4 text-edtech-navy-850 font-medium">
                                    {row.intervention}
                                </td>
                                <td className="py-4 px-4 text-emerald-700 font-bold">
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