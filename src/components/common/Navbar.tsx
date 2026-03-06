"use client"

import { Home, MapPin, Pill, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
            <div className="flex w-[92%] max-w-md h-16 items-center justify-around rounded-2xl bg-white backdrop-blur-md shadow-lg border border-gray-100">

                <Link href="/" className={`${baseStyle} ${isActive("/") ? activeStyle : inactiveStyle}`}>
                    <div className={`${iconBase} ${isActive("/") ? iconActive : iconInactive}`}>
                        <Home size={22} />
                    </div>
                    홈
                </Link>

                <Link href="/medicine" className={`${baseStyle} ${isActive("/medicine") ? activeStyle : inactiveStyle}`}>
                    <div className={`${iconBase} ${isActive("/medicine") ? iconActive : iconInactive}`}>
                        <Search size={22} />
                    </div>
                    약품 검색
                </Link>
                
                <Link href="/pharmacy" className={`${baseStyle} ${isActive("/pharmacy") ? activeStyle : inactiveStyle}`}>
                    <div className={`${iconBase} ${isActive("/pharmacy") ? iconActive : iconInactive}`}>
                        <MapPin size={22} />
                    </div>
                    약국 찾기
                </Link>
                
                <Link href="/drawer" className={`${baseStyle} ${isActive("/drawer") ? activeStyle : inactiveStyle}`}>
                    <div className={`${iconBase} ${isActive("/drawer") ? iconActive : iconInactive}`}>
                        <Pill size={22} />
                    </div>
                    약품 서랍
                </Link>

            </div>
        </nav>
    )
}