import Link from "next/link";
import { LayoutDashboard, Building2, Users, Target, CalendarClock, Package, FileText, BarChart3, Settings, LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";

const nav = [
  ["/dashboard","Dashboard",LayoutDashboard],
  ["/customers","Customers",Building2],
  ["/contacts","Contacts",Users],
  ["/opportunities","Opportunities",Target],
  ["/follow-ups","Follow-ups",CalendarClock],
  ["/products","Products",Package],
  ["/quotations","Quotations",FileText],
  ["/reports","Reports",BarChart3],
];

export function Sidebar() {
  return <aside className="sidebar" style={{display:"flex",flexDirection:"column"}}>
    <div className="brand">DEON CRM<small>OUTDOOR GROWTH SYSTEM</small></div>
    <nav className="nav" style={{flex:1}}>
      {nav.map(([href,label,Icon]) => <Link key={String(href)} href={String(href)}><Icon size={17}/>{String(label)}</Link>)}
      <div className="nav-sep" />
      <Link href="/settings"><Settings size={17}/>Settings</Link>
    </nav>
    <form action={logout}><button className="btn" style={{width:"100%",justifyContent:"flex-start",background:"rgba(255,255,255,.06)",color:"#cbd5e1"}}><LogOut size={16}/>Sign out</button></form>
  </aside>;
}
