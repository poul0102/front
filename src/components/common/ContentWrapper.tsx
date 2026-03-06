export default function ContentWrapper({
    children,
} : {
    children: React.ReactNode;
}) {
    return (
        <main className="flex justify-center px-2">
            <div className="w-(--width-app) max-w-md py-4">
                {children}
            </div>
        </main>
    );
}
