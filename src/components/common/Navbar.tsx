"use client"

import clsx from "clsx";
import { Home, MapPin, Pill, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { href: "/", icon: <Home size={22} />, label: "홈" },
    { href: "/medicine", icon: <Search size={22} />, label: "약품 검색" },
    { href: "/pharmacy", icon: <MapPin size={22} />, label: "약국 찾기" },
    { href: "/drawer", icon: <Pill size={22} />, label: "약품 서랍" },
]

export default function Navbar() {
    const pathname = usePathname();
    const isActive = (path: string) => pathname === path;

    const baseStyle = "flex flex-col items-center text-xs";
    const activeStyle = "text-blue-600";
    const inactiveStyle = "text-gray-400";

    const iconBase = "p-2 rounded-xl";
    const iconActive = "bg-blue-100 text-blue-600";
    const iconInactive = "text-gray-400";

    return (
        <nav className="fixed bottom-5 left-0 right-0 flex justify-center z-50">
            <div className="flex w-(--width-app) max-w-md h-16 items-center justify-around rounded-2xl bg-white backdrop-blur-md shadow-lg border border-gray-100">
                {navItems.map(({ href, icon, label }) => (
                    <Link key={href} href={href} className={clsx(baseStyle, isActive(href) ? activeStyle : inactiveStyle)}>
                        <div className={clsx(iconBase, isActive(href) ? iconActive : iconInactive)}>
                            {icon}
                        </div>
                        {label}
                    </Link>
                ))}
            </div>
        </nav>
    )
}
