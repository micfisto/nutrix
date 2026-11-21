import {useRef} from "react";

export function useSwipe(onSwipeLeft, onSwipeRight) {

    const touchStartX = useRef(null);
    const touchEndX = useRef(null);
    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        touchEndX.current = null;
        touchStartX.current = e.targetTouches[0]?.clientX ?? null;
    };

    const onTouchMove = (e) => {
        touchEndX.current = e.targetTouches[0]?.clientX ?? null;
    };

    const onTouchEnd = () => {
        if (touchStartX.current === null || touchEndX.current === null) return;

        const distance = touchStartX.current - touchEndX.current;

        if (distance > minSwipeDistance)
            onSwipeLeft?.();
        else if (distance < -minSwipeDistance)
            onSwipeRight?.();

        touchStartX.current = null;
        touchEndX.current = null;
    };

    return {
        onTouchStart,
        onTouchEnd,
        onTouchMove
    };
}