import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <main className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-margin-mobile py-24 bg-surface">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-corporate-red font-bold mb-3">
                404 Error
            </span>
            <h1 className="font-headline-lg text-headline-lg text-primary font-bold mb-4">
                Page Not Found
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-8">
                The page you're looking for doesn't exist or may have moved.
            </p>
            <Link
                to="/"
                className="px-7 py-3.5 bg-primary-container text-white font-label-md text-label-md rounded font-semibold tracking-wide shadow-sm hover:bg-deep-navy transition-all duration-200"
            >
                Back to Home
            </Link>
        </main>
    );
}