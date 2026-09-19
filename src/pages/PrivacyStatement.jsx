import PrivacyHeader from "../components/privacy-statement/PrivacyHeader";
import ConfidentialityIndexCard from "../components/privacy-statement/ConfidentialityIndexCard";
import SecretariatContactCard from "../components/privacy-statement/SecretariatContactCard";
import PrivacyArticles from "../components/privacy-statement/PrivacyArticles";

export default function PrivacyStatement() {
    return (
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
            <PrivacyHeader />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-8">
                    <ConfidentialityIndexCard />
                    <SecretariatContactCard />
                </aside>

                <PrivacyArticles />
            </div>
        </main>
    );
}