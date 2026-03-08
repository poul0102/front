import { InputHTMLAttributes } from "react";

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> { }

export default function AuthInput({ className = "", ...props }: AuthInputProps) {
    return (
        <input
            {...props}
            className={`border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${className}`}
        />
    );
}
