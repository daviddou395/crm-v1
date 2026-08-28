import { login, signup } from "./actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{error?:string;success?:string}> }) {
  const params = await searchParams;
  return <div className="login-wrap"><div className="login-card">
    <h1>DEON CRM</h1><p>Customer, pipeline and follow-up management.</p>
    {params.error && <div className="error">{params.error}</div>}
    {params.success && <div className="success">{params.success}</div>}
    <form className="stack">
      <div className="field"><label>Email</label><input name="email" type="email" required placeholder="you@company.com"/></div>
      <div className="field"><label>Password</label><input name="password" type="password" required minLength={6}/></div>
      <button formAction={login} className="btn btn-primary" style={{justifyContent:"center"}}>Sign in</button>
      <button formAction={signup} className="btn btn-secondary" style={{justifyContent:"center"}}>Create first account</button>
    </form>
  </div></div>;
}
