import { useState, useEffect, useRef } from "react";

// A "custom hook" is just a regular function whose name starts with
// "use" and that calls other hooks inside it. It exists so multiple
// components can reuse the same piece of stateful logic instead of
// copy-pasting it. This one recreates the original vanilla-JS counter:
// count up to `target` once the element scrolls into view.
export default function useCountUp(target, speed = 200) {
    const [count, setCount] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);
    // useRef gives us a mutable box that persists across renders WITHOUT
    // causing a re-render when it changes (unlike useState). Perfect for
    // holding a reference to a real DOM node, which is what we need here
    // to observe when it enters the viewport.
    const elementRef = useRef(null);

    useEffect(() => {
        // useEffect runs code that reaches "outside" React — subscribing to
        // the browser's IntersectionObserver API, timers, or (later) network
        // requests. It runs after render, and the function you return from
        // it ("the cleanup function") runs when the component unmounts, so
        // you don't leak observers/timers.
        const node = elementRef.current;
        if (!node || hasStarted) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasStarted(true);
                    observer.unobserve(node);
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [hasStarted]);

    useEffect(() => {
        if (!hasStarted) return;
        const step = Math.max(1, Math.ceil(target / (speed / 5)));
        let current = 0;

        const interval = setInterval(() => {
            current += step;
            if (current < target) {
                setCount(current);
            } else {
                setCount(target);
                clearInterval(interval);
            }
        }, 25);

        return () => clearInterval(interval);
    }, [hasStarted, target, speed]);

    return { count, elementRef };
}