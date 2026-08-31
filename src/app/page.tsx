import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center p-6 text-stone-900">
      <div className="max-w-md w-full bg-white border border-stone-200/80 p-8 rounded-3xl shadow-xl space-y-6 text-center">
        <div>
          <span className="px-3.5 py-1 bg-amber-50 text-amber-800 text-xs font-semibold rounded-full uppercase tracking-wider border border-amber-200/60">
            Secure Clinical Gateway
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight mt-3 text-stone-900">Clinician Portal</h1>
          <p className="text-stone-500 text-sm mt-1">Authenticate securely to access your practice workspace and appointment queues.</p>
        </div>

        <div className="space-y-3 pt-2">
          <Link href="/doctor/login" className="block w-full py-3.5 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-xl shadow-md transition text-sm">
            Sign In to Account
          </Link>
          <Link href="/doctor/register" className="block w-full py-3.5 bg-white hover:bg-stone-50 text-stone-700 border border-stone-300 font-semibold rounded-xl transition text-sm">
            Create New Account (Sign Up)
          </Link>
        </div>

        <div className="pt-2 border-t border-stone-100">
          <p className="text-[11px] text-stone-400">
            Protected by enterprise-grade encryption & HIPAA-compliant security standards.
          </p>
        </div>
      </div>
    </main>
  );
}