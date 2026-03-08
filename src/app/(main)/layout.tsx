import Navbar from "@/components/common/Navbar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="app-container">
      <Navbar />
      {children}
    </div>
  );
}
