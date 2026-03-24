"use client";

import { useEffect, useRef } from "react";

type Props = {
    children: React.ReactNode;
    onClose: () => void;
}

export default function ModalLayout({ children, onClose }: Props) {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
                onClose();
            }
        };

        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEsc);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEsc);
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4 z-50">
            <div
                ref={modalRef}
                className="bg-white rounded-2xl p-6 w-full max-w-md shadow-lg relative max-h-[80vh] overflow-y-auto"
                role="dialog"
                aria-modal="true"
            >
                {children}
            </div>
        </div>
    );
}
