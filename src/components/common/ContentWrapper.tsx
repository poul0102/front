export default function ContentWrapper({
    children,
} : {
    children: React.ReactNode;
}) {
    return (
        <main className="flex justify-center px-2">
            <div className="w-[92%] max-w-md py-4">
                {children}
            </div>
        </main>
    );
}