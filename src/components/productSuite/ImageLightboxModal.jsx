export default function ImageLightboxModal({ isOpen, imgSrc, title, onClose }) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] bg-primary/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="relative max-w-5xl w-full bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-outline-variant bg-surface-muted">
                    <h5 className="font-headline-lg text-[18px] text-primary font-bold">
                        {title}
                    </h5>
                    <button
                        className="text-on-surface-variant hover:text-corporate-red p-1 rounded transition-colors"
                        onClick={onClose}
                        aria-label="Close preview"
                    >
                        <span className="material-symbols-outlined text-[24px]">close</span>
                    </button>
                </div>
                <div className="p-2 bg-deep-navy flex items-center justify-center">
                    <img
                        src={imgSrc}
                        alt="Modal enlarged view"
                        className="max-h-[75vh] w-auto object-contain"
                    />
                </div>
            </div>
        </div>
    );
}