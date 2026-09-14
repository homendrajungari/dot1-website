import { FLAGSHIP_CLIENTS } from "../../data/othersData";
import ClientCard from "./ClientCard";

export default function OthersClients() {
    return (
        <section className="my-16">
            <div className="mb-10">
                <span className="font-label-md text-label-md text-corporate-red uppercase font-bold tracking-widest block mb-2">
                    PROVEN TRACK RECORD
                </span>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary font-bold tracking-tight">
                    Our Flagship Clients
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-2">
                    Real-world case studies detailing how DOT1 deployed enterprise
                    platforms, modernized multi-country architectures, and united
                    complex workforces for global category leaders.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {FLAGSHIP_CLIENTS.map((client) => (
                    <ClientCard key={client.id} client={client} />
                ))}
            </div>
        </section>
    );
}