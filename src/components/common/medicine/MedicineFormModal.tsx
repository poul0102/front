"use client";

import ModalLayout from "@/components/common/ModalLayout";
import { DrawerMedicine } from "@/types/drawer";
import { Medicine } from "@/types/medicine";
import { useEffect, useState } from "react";

type Props = {
    mode: "add" | "edit";
    isOpen: boolean;
    medicine: Medicine | DrawerMedicine | null;
    onClose: () => void;
    onConfirm: (data: {
        expirationDate: string;
        quantity: number;
    }) => void;
}

export default function MedicineFormModal({ mode, isOpen, medicine, onClose, onConfirm }: Props) {
    const [expirationDate, setExpirationDate] = useState("");
    const [quantity, setQuantity] = useState("1");

    useEffect(() => {
        if (isOpen && medicine) {
            if (mode === "edit" && "expirationDate" in medicine) {
                setExpirationDate((medicine as DrawerMedicine).expirationDate.split("T")[0] || "");
                setQuantity(String((medicine as DrawerMedicine).quantity) || "1");
            } else {
                setExpirationDate("");
                setQuantity("1");
            }
        }
    }, [isOpen, medicine, mode]);

    if (!isOpen || !medicine) return null;

    const isValid = expirationDate && Number(quantity) > 0;

    const modalTitle = mode === "add" ? "약품 추가" : "약품 정보 수정";
    const submitText = mode === "add" ? "추가" : "수정";

    return (
        <ModalLayout onClose={onClose}>
            <h2 className="text-lg font-semibold mb-4">
                {modalTitle}
            </h2>

            <p className="mb-6 font-medium">
                {medicine.name}
            </p>

            <div className="mb-4">
                <label className="text-sm text-gray-600">
                    유통기한
                </label>
                <input
                    type="date"
                    value={expirationDate}
                    onChange={(e) => setExpirationDate(e.target.value)}
                    className="w-full mt-1 border rounded-lg px-3 py-2"
                />
            </div>

            <div className="mb-6">
                <label className="text-sm text-gray-600">
                    수량
                </label>
                <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full mt-1 border rounded-lg px-3 py-2"
                />
            </div>

            <div className="flex gap-2">
                <button
                    onClick={onClose}
                    className="flex-1 py-2 rounded-lg border"
                >
                    취소
                </button>
                <button
                    onClick={() => onConfirm({ expirationDate, quantity: Number(quantity) })}
                    disabled={!isValid}
                    className={`flex-1 py-2 rounded-lg text-white ${isValid ? "bg-blue-500" : "bg-gray-300"}`}
                >
                    {submitText}
                </button>
            </div>
        </ModalLayout>
    );
}
