import { useState } from "react";
import { DELIVERY_HUBS } from "../../data/contactData";
import LocationMap from "./LocationMap";
import DeliveryHubs from "./DeliveryHubs";

export default function ContactLocations() {
    const [selectedHubCode, setSelectedHubCode] = useState(DELIVERY_HUBS[0].code);
    const selectedHub =
        DELIVERY_HUBS.find((hub) => hub.code === selectedHubCode) ?? DELIVERY_HUBS[0];

    return (
        <section className="w-full py-16 md:py-20">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <LocationMap selectedHub={selectedHub} />
                    <DeliveryHubs selectedHubCode={selectedHubCode} onSelectHub={setSelectedHubCode} />
                </div>
            </div>
        </section>
    );
}