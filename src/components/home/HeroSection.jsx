import { useEffect, useRef, useState } from "react";

function ConnectingDotsCanvas() {
    const canvasRef = useRef(null);
    // We only need `isPlaying` for the *play/pause button UI*. The
    // animation loop itself reads a ref (not state) so the 60fps loop
    // doesn't trigger 60 re-renders per second.
    const playingRef = useRef(true);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let width, height;
        let animFrameId;

        const particleCount = 100;
        const particles = [];

        const resizeCanvas = () => {
            width = canvas.width = canvas.parentElement.offsetWidth;
            height = canvas.height = canvas.parentElement.offsetHeight;
        };
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        class Dot {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 1.2;
                this.vy = (Math.random() - 0.5) * 1.2;
                this.radius = Math.random() * 2.5 + 2;
                this.pulse = Math.random() * Math.PI;
                this.color =
                    Math.random() > 0.3 ? "#38bdf8" : Math.random() > 0.5 ? "#fdda5a" : "#ffffff";
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.pulse += 0.04;
                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;
            }
            draw() {
                const r = this.radius + Math.sin(this.pulse) * 1.2;
                ctx.beginPath();
                ctx.arc(this.x, this.y, Math.max(1, r), 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        for (let i = 0; i < particleCount; i++) particles.push(new Dot());

        const animate = () => {
            animFrameId = requestAnimationFrame(animate);
            if (!playingRef.current) return;
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 150) {
                        const alpha = (1 - dist / 150) * 0.45;
                        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                        ctx.lineWidth = 1.3;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            particles.forEach((p) => {
                p.update();
                p.draw();
            });


        };

        animate();

        // Cleanup: stop the loop and remove the listener when this
        // component unmounts, so nothing keeps running in the background.
        // return () => {
        //     playingRef.current = false;
        //     cancelAnimationFrame(animFrameId);
        //     window.removeEventListener("resize", resizeCanvas);
        // };
    }, []);

    // Expose a way for the parent to toggle playback via a ref callback
    return { canvasRef, playingRef };
}

export default function HeroSection() {
    const videoRef = useRef(null);
    const { canvasRef, playingRef } = ConnectingDotsCanvasHook();
    const [isPlaying, setIsPlaying] = useState(true);

    function ConnectingDotsCanvasHook() {
        return ConnectingDotsCanvas();
    }

    const handleToggle = () => {
        const video = videoRef.current;
        if (isPlaying) {
            video?.pause();
            playingRef.current = false;
        } else {
            video?.play();
            playingRef.current = true;
        }
        setIsPlaying((prev) => !prev);
    };

    return (
        <section
            className="hero_custom relative bg-[#030712] text-on-primary overflow-hidden min-h-180 lg:min-h-200 flex items-center py-8 lg:py-14"
            id="hero_custom"
        >
            <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
                <video
                    ref={videoRef}
                    autoPlay
                    className="w-full h-full object-cover scale-105 transition-opacity duration-700 brightness-110 contrast-125 saturate-125"
                    loop
                    muted
                    playsInline
                    style={{ opacity: 0.85 }}
                >
                    <source
                        src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-with-graphs-and-data-31913-large.mp4"
                        type="video/mp4"
                    />
                </video>
                <canvas ref={canvasRef} id="hero-constellation-canvas" />
            </div>

            <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-[#030712]/70 via-[#050e1f]/40 to-transparent z-2" />
            <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-[#030712] via-transparent to-transparent opacity-80 z-2" />
            <div className="absolute inset-0 hero-glow-grid opacity-20 pointer-events-none z-2" />
            <div className="absolute -top-32 right-1/4 w-125 h-125 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none z-2" />
            <div className="absolute -bottom-24 left-10 w-125 h-80 bg-corporate-red/25 rounded-full blur-[130px] pointer-events-none z-2" />

            <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                    {/* Left Column */}
                    <div className="lg:col-span-7 flex flex-col items-start space-y-7 p-6 sm:p-8 rounded-2xl bg-slate-950/25  border border-white/10 shadow-2xl">
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 shadow-sm">
                            <span className="inline-block w-2.5 h-2.5 rounded-full bg-secondary-container shadow-[0_0_12px_#fdda5a] animate-pulse" />
                            <span className="font-label-sm text-[12px] uppercase tracking-wider text-white font-semibold">
                                CERTIFIED SAP GOLD PARTNER &amp; GLOBAL MEMBER FIRM
                            </span>
                        </div>

                        <h1 className="font-headline-lg-mobile md:font-headline-xl text-3xl md:text-[54px] lg:font-display-lg lg:text-[66px] font-extrabold tracking-tight leading-[1.07] text-white drop-shadow-md">
                            Your Trusted <br className="hidden sm:inline" />
                            <span className="bg-linear-to-r from-primary-fixed via-white to-cyan-200 bg-clip-text text-transparent">
                                Technology
                            </span>{" "}
                            Transformation Partner
                        </h1>

                        <p className="font-body-lg text-[19px] text-surface-container-highest/95 max-w-2xl leading-relaxed drop-shadow-sm">
                            We help organizations connect the dots across people, processes, and technology with
                            SAP, UKG, and Digital Solutions. Delivering measurable, outcome-based business impact.
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-4">

                            <a className="bg-white text-deep-navy hover:bg-surface-container-high shadow-lg hover:shadow-xl transition-all duration-200 font-label-md text-label-md px-8 py-4 rounded-lg font-bold flex items-center gap-2 group"
                                href="#services"
                            >
                                <span>Explore Capabilities</span>
                                <span className="material-symbols-outlined text-[20px] group-hover:translate-y-0.5 transition-transform">
                                    expand_more
                                </span>
                            </a>

                            <a className="border border-white/40 hover:border-white text-white hover:bg-white/15 backdrop-blur-sm font-label-md text-label-md px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-sm"
                                href="#pillars"
                            >
                                Learn More
                            </a>
                        </div>

                        <div className="pt-3 flex items-center gap-3 text-surface-container-highest/90 font-label-sm text-label-sm">
                            <span className="material-symbols-outlined text-secondary-fixed text-[20px]">verified</span>
                            <span>Member of Andersen Consulting • Advise • Deliver • Optimize</span>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-5">
                        <div className="relative p-7 md:p-9 bg-slate-900/55  rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
                            <div className="absolute -right-20 -top-20 w-48 h-48 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none" />
                            <div className="flex items-center justify-between pb-6 border-b border-white/15">
                                <div className="flex items-center gap-3.5">
                                    <div className="w-11 h-11 rounded-xl bg-corporate-red flex items-center justify-center text-white font-black text-lg shadow-md tracking-wider">
                                        D1
                                    </div>
                                    <div>
                                        <h3 className="font-label-md text-label-md font-bold text-white tracking-wide">
                                            DOT1 Solutions
                                        </h3>
                                        <p className="font-label-sm text-[12px] text-surface-container-highest/80">
                                            Enterprise Delivery Framework
                                        </p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-secondary-container/20 text-secondary-fixed rounded-full text-[11px] font-bold uppercase tracking-wider border border-secondary-fixed/40">
                                    Accredited
                                </span>
                            </div>

                            <div className="space-y-3.5 pt-6">
                                <FrameworkRow
                                    icon="domain"
                                    iconColor="text-secondary-container"
                                    title="Advise"
                                    tag="Strategy"
                                    tagColor="text-secondary-fixed"
                                    description="Strategic architecture & business transformation advisory"
                                />
                                <FrameworkRow
                                    icon="construction"
                                    iconColor="text-cyan-300"
                                    title="Deliver"
                                    tag="Implementation"
                                    tagColor="text-cyan-300"
                                    description="Robust execution for SAP, UKG, and Cloud Native ecosystems"
                                />
                                <FrameworkRow
                                    icon="tune"
                                    iconColor="text-secondary-fixed"
                                    title="Optimize"
                                    tag="AMS"
                                    tagColor="text-secondary-fixed"
                                    description="Sustained managed services, bolt-ons & analytical agility"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 right-6 md:right-margin-desktop z-30">
                <button
                    aria-label={isPlaying ? "Pause background video" : "Play background motion"}
                    onClick={handleToggle}
                    className="hero_custom__video_button inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/70 hover:bg-slate-800/90 backdrop-blur-md border border-white/30 text-white shadow-xl text-xs font-semibold cursor-pointer group"
                    type="button"
                >
                    <span className="inline-flex items-center justify-center">
                        {isPlaying ? (
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                            </svg>
                        ) : (
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        )}
                    </span>
                    <span className="hidden sm:inline font-label-sm">
                        {isPlaying ? "Pause Motion" : "Play Motion"}
                    </span>
                </button>
            </div>
        </section>
    );
}

function FrameworkRow({ icon, iconColor, title, tag, tagColor, description }) {
    return (
        <div className="p-4 rounded-xl bg-white/[0.07] border border-white/15 hover:border-cyan-300/40 hover:bg-white/12 transition-all flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0 text-white">
                <span className={`material-symbols-outlined text-[22px] ${iconColor}`}>{icon}</span>
            </div>
            <div>
                <h4 className="font-label-md text-label-md text-white font-semibold flex items-center gap-2">
                    {title} <span className={`text-[11px] font-normal ${tagColor}`}>• {tag}</span>
                </h4>
                <p className="font-label-sm text-[12.5px] text-surface-container-highest/80">{description}</p>
            </div>
        </div>
    );
}