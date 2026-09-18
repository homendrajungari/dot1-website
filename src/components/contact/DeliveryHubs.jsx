import { DELIVERY_HUBS } from "../../data/contactData";
import HubCard from "./HubCard";

export default function DeliveryHubs({ selectedHubCode, onSelectHub }) {
    return (
        <div className="lg:col-span-6 space-y-5">
            <div className="border-b border-outline-variant/40 pb-4">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 bg-corporate-red rounded-none" />
                            <h2 className="font-label-md text-label-md uppercase font-bold tracking-wider text-primary">
                                DELIVERY HUBS & OFFICES
                            </h2>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                            Direct access to our strategic delivery nerve centers across India.
                        </p>
                    </div>
                    <span className="hidden sm:inline-flex px-2.5 py-1 rounded bg-surface-muted border border-outline-variant/50 font-label-sm text-label-sm text-primary font-semibold">
                        {DELIVERY_HUBS.length} Primary Nodes
                    </span>
                </div>
            </div>

            {DELIVERY_HUBS.map((hub) => (
                <HubCard
                    key={hub.code}
                    hub={hub}
                    isSelected={hub.code === selectedHubCode}
                    onSelect={onSelectHub}
                />
            ))}
        </div>
    );
}