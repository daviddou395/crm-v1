import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";

export default function CrmLayout({ children }: { children:React.ReactNode }) {
  return <div className="crm-shell"><Sidebar/><div className="main"><Topbar/><main className="content">{children}</main></div></div>;
}
