"use client";

import { User } from "lucide-react";
import { useState } from "react";
import SideMenu from "./SideMenu";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <header className="flex justify-center pt-4">
                <div className="w-(--width-app) max-w-md h-14 flex items-center justify-between px-4 rounded-2xl bg-white border border-gray-200">

                    <h1 className="text-lg font-semibold text-blue-600">
                        MPS
                    </h1>

                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        className="p-2 rounded-lg"
                        aria-label="내 정보 메뉴 열기"
                    >
                        <User size={22} />
                    </button>
                        
                </div>
            </header>

            <SideMenu open={open} setOpen={setOpen} />
        </>
        
    )
}
