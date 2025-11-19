import Sidebar from "@/components/sidebar";

export default function ProfilLayout({ children }: { children: React.ReactNode }) {
  return <Sidebar title="Profil">{children}</Sidebar>;
}
