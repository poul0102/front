import Link from "next/link";
import { ReactNode } from "react";

type Props = {
    title: string;
    onSubmit: (e: React.FormEvent) => void;
    submitText: string;
    footerText: string;
    footerLinkText: string;
    footerLinkHref: string;
    children: ReactNode;
};

export default function AuthForm({
    title,
    onSubmit,
    submitText,
    footerText,
    footerLinkText,
    footerLinkHref,
    children,
}: Props) {
    return (
        <form
            onSubmit={onSubmit}
            className="flex flex-col gap-4 w-80 p-6 border rounded-lg bg-white shadow"
        >
            <h1 className="text-2xl font-bold text-center">{title}</h1>

            {children}

            <button
                type="submit"
                className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
            >
                {submitText}
            </button>

            <div className="text-center text-sm">
                {footerText}{" "}
                <Link
                    href={footerLinkHref}
                    className="text-blue-500 hover:underline"
                >
                    {footerLinkText}
                </Link>
            </div>
        </form>
    );
}
