import { Search, Plus } from "lucide-react";
import Link from "next/link";

export function Topbar() {
  return <header className="topbar">
    <form className="searchbox" action="/search">
      <Search size={17}/>
      <input name="q" placeholder="Search companies, contacts, opportunities, quotations..." />
    </form>
    <Link href="/customers?new=1" className="btn btn-primary"><Plus size={16}/> New Customer</Link>
  </header>;
}
