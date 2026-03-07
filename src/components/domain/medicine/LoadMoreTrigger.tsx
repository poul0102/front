"use client";

import { useEffect, useRef } from "react";

type Props = {
    hasNextPage: boolean;
    fetchNextPage: () => void;
};

export default function LoadMoreTrigger({ hasNextPage, fetchNextPage, }: Props) {
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage) {
                    fetchNextPage();
                }
            },
            { threshold: 1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [hasNextPage, fetchNextPage]);

    return <div ref={ref} className="h-10" />;
}