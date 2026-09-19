import TermsHeader from "../components/terms/TermsHeader";
import MobileQuickNav from "../components/terms/MobileQuickNav";
import ClauseIndexSidebar from "../components/terms/ClauseIndexSidebar";
import TermsArticles from "../components/terms/TermsArticles";

export default function Terms() {
    return (
        <main className="w-full max-w-container-max mx-auto px-4 sm:px-8 lg:px-margin-desktop py-12 lg:py-16">
            <TermsHeader />
            <MobileQuickNav />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <ClauseIndexSidebar />
                <TermsArticles />
            </div>
        </main>
    );
}