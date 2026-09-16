import { useState } from "react";
import LeadershipHero from "../components/leadership/LeadershipHero";
import FilterTabs from "../components/leadership/FilterTabs";
import LeaderCard from "../components/leadership/LeaderCard";
import GovernancePrinciples from "../components/leadership/GovernancePrinciples";
import { LEADERS } from "../data/leadershipData";

export default function Leadership() {
    const [activeCategory, setActiveCategory] = useState("all");

    const visibleLeaders =
        activeCategory === "all"
            ? LEADERS
            : LEADERS.filter((leader) => leader.category === activeCategory);

    return (
        <main className="w-full">
            <LeadershipHero />
            <FilterTabs activeCategory={activeCategory} onSelect={setActiveCategory} />

            <section className="py-16 md:py-24 px-5 md:px-margin-desktop">
                <div className="max-w-container-max mx-auto space-y-12">
                    {visibleLeaders.map((leader) => (
                        <LeaderCard key={leader.id} leader={leader} />
                    ))}
                </div>
            </section>

            <GovernancePrinciples />
        </main>
    );
}