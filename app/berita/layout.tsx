import Sidebar from "@/components/sidebar";

export default function BeritaLayout({ children }: { children: React.ReactNode }) {
  return (
    <Sidebar title="Berita">
      {children}
    </Sidebar>
  );
}
