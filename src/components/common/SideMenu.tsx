"use client";

import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import { useAuth } from "@/providers/auth-provider";
import { KeyRound, LogOut, X } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface Props {
    open: boolean;
    setOpen: (open: boolean) => void;
}

export default function SideMenu({ open, setOpen }: Props) {
    const { logout } = useAuth();
    const router = useRouter();

    // TODO: 실제 사용자 정보를 가져오는 로직으로 대체 필요
    const user = {
        name: "홍길동",
        id: "test01"
    };

    const handleLogout = async () => {
        try {
            await logout();

            setOpen(false);

            router.push("/login");
        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message || "로그아웃 중 오류가 발생했습니다.");
        }
    };

    return (
        <>
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
                />
            )}

            <div
                className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl z-50
                    transform transition-transform duration-300
                    ${open ? "translate-x-0" : "translate-x-full"}`}
            >
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="font-semibold text-lg">내 정보</h2>

                    <button onClick={() => setOpen(false)} aria-label="메뉴 닫기">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-4">
                    <div className="border rounded-xl p-4 bg-gray-50 flex flex-col gap-3">
                        <div>
                            <p className="text-sm text-gray-500">이름</p>
                            <p className="font-medium">{user.name}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">아이디</p>
                            <p className="font-medium">{user.id}</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col p-4 gap-4">
                    <button type="button" className="flex items-center gap-3 p-2 rounded-lg">
                        <KeyRound size={18} />
                        비밀번호 변경
                    </button>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex items-center gap-3 p-2 rounded-lg text-red-500">
                        <LogOut size={18} />
                        로그아웃
                    </button>
                </div>
            </div>
        </>
    )
}
