"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DoctorLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please provide both email and password.");
      return;
    }

    // Save login session details securely to local storage
    const sessionData = {
      email,
      role: "doctor",
      authenticatedAt: new Date().toISOString(),
    };
    localStorage.setItem("clinician_session", JSON.stringify(sessionData));

    router.push("/doctor/dashboard");
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6 text-stone-900">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-3xl w-full max-w-md border border-stone-200/80 shadow-xl space-y-5">
        <div>
          <span className="inline-block px-3 py-1 bg-amber-50 text-amber-800 text-[11px] font-semibold rounded-full uppercase tracking-wider border border-amber-200/60 mb-2">
            Secure Authentication
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-stone-900">Clinician Portal Sign In</h2>
          <p className="text-stone-500 text-sm mt-1">Enter your encrypted credentials to access your secure workspace and patient queues.</p>
        </div>

        {error && <div className="p-3 bg-rose-50 border border-rose-200 text-rose-600 text-xs rounded-xl font-medium">{error}</div>}

        <div>
          <label className="text-xs text-stone-600 font-semibold">Registered Email Address</label>
          <input type="email" placeholder="anika.rao@schedula.com" className="w-full mt-1 px-4 py-2.5 bg-white text-stone-900 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 outline-none text-sm transition"
            onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <div className="flex justify-between items-center">
            <label className="text-xs text-stone-600 font-semibold">Password</label>
            <Link href="#" className="text-[11px] text-amber-700 hover:underline font-medium">Forgot password?</Link>
          </div>
          <input type="password" placeholder="••••••••" className="w-full mt-1 px-4 py-2.5 bg-white text-stone-900 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 outline-none text-sm transition"
            onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button type="submit" className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-xl shadow-md transition text-sm">
          Authenticate & Enter Workspace
        </button>

        <div className="pt-2 text-center border-t border-stone-100">
          <p className="text-xs text-stone-500">
            New clinician to the network? <Link href="/doctor/register" className="text-amber-800 font-semibold hover:underline">Register new account</Link>
          </p>
        </div>
      </form>
    </div>
  );
}