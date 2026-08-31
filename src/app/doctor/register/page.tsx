"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DoctorRegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    specialty: "General medicine",
    phone: "",
    experienceYears: "",
    consultationFee: "",
    bio: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.password || !formData.phone || !formData.experienceYears || !formData.consultationFee) {
      setError("Please fill in all required fields.");
      return;
    }

    setIsLoading(true);

    try {
      // Retrieve existing registered doctors from localStorage or initialize empty array
      const existingDoctors = JSON.parse(localStorage.getItem("schedula_doctors") || "[]");

      // Check if email is already registered
      const emailExists = existingDoctors.some((doc: any) => doc.email.toLowerCase() === formData.email.toLowerCase());
      if (emailExists) {
        setError("An account with this email already exists.");
        setIsLoading(false);
        return;
      }

      // Append new doctor and save back to localStorage
      const newDoctor = {
        id: `doc-${Date.now()}`,
        ...formData,
        avatar: "",
      };

      existingDoctors.push(newDoctor);
      localStorage.setItem("schedula_doctors", JSON.stringify(existingDoctors));

      setTimeout(() => {
        setIsLoading(false);
        router.push("/doctor/login");
      }, 600);
    } catch (err) {
      setError("Failed to save account to local storage.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white border border-stone-200/80 p-8 rounded-3xl shadow-sm space-y-6">
        <div>
          <span className="inline-block px-3 py-1 bg-amber-50 text-amber-800 text-[11px] font-semibold rounded-full uppercase tracking-wider border border-amber-200/60 mb-2">
            Clinician Onboarding
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">Create Doctor Account</h1>
          <p className="text-stone-500 text-sm mt-1">Register your professional credentials to join the clinical network.</p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-700">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Dr. Jane Doe"
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-stone-400"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-700">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane.doe@schedula.com"
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-stone-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-700">Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-stone-400"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-700">Phone Number *</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-stone-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-700">Specialty *</label>
              <select
                name="specialty"
                value={formData.specialty}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-stone-400"
              >
                <option value="General medicine">General Medicine</option>
                <option value="Dermatology">Dermatology</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Orthopedic Surgery">Orthopedic Surgery</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-700">Experience (Years) *</label>
              <input
                type="number"
                name="experienceYears"
                value={formData.experienceYears}
                onChange={handleChange}
                placeholder="5"
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-stone-400"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-700">Fee ($) *</label>
              <input
                type="number"
                name="consultationFee"
                value={formData.consultationFee}
                onChange={handleChange}
                placeholder="150"
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-stone-400"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-stone-700">Professional Bio</label>
            <textarea
              name="bio"
              rows={3}
              value={formData.bio}
              onChange={handleChange}
              placeholder="Brief overview of your clinical background and medical expertise..."
              className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-stone-400 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-semibold text-sm shadow-md transition disabled:opacity-50"
          >
            {isLoading ? "Creating Account..." : "Register & Continue"}
          </button>
        </form>

        <p className="text-center text-xs text-stone-500">
          Already have an account?{" "}
          <Link href="/doctor/login" className="font-semibold text-stone-900 underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}