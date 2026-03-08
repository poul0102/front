import { useState } from "react";

export default function useForm<T extends Record<string, string>>(initialValue: T) {
    const [form, setForm] = useState<T>(initialValue);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return {
        form,
        setForm,
        handleChange,
    };
}
