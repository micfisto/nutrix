import {useRef} from "react";

export function useSwipe(onSwipeLeft, onSwipeRight) {

    const touchStartX = useRef(0);
    const touchEndX = useRef(0);
    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        touchStartX.current = e.targetTouches[0].clientX;
    };

    const onTouchMove = (e) => {
        touchEndX.current = e.targetTouches[0].clientX;
    };

    const onTouchEnd = () => {
        if (!touchStartX.current || !touchEndX.current) return;

        const distance = touchStartX.current - touchEndX.current;

        if (distance > minSwipeDistance)
            onSwipeLeft();
        else if (distance < -minSwipeDistance)
            onSwipeRight();

        touchStartX.current = 0;
        touchEndX.current = 0;
    };

    return {
        onTouchStart,
        onTouchEnd,
        onTouchMove
    };
}