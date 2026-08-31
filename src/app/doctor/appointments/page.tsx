"use client";

import { useState } from "react";
import { appointments as mockAppointments } from "@/lib/mock-data/appointments";
import Link from "next/link";

export default function AllAppointmentsPage() {
  const [filter, setFilter] = useState("all");

  const filteredAppointments = mockAppointments.filter((apt) => {
    if (filter === "all") return true;
    return apt.status === filter;
  });

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-stone-200 pb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-stone-900">All Patient Appointments</h1>
            <p className="text-stone-500 text-sm mt-1">Review and filter historical and upcoming clinical appointments.</p>
          </div>
          <Link href="/doctor/dashboard" className="px-4 py-2 bg-stone-900 text-white rounded-xl text-sm font-semibold shadow-sm hover:bg-stone-800 transition">
            Back to Dashboard
          </Link>
        </header>

        {/* Filter Toolbar */}
        <div className="flex gap-2">
          {["all", "confirmed", "pending", "cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                filter === status ? 'bg-stone-900 text-white shadow-sm' : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Appointments Table */}
        <div className="bg-white border border-stone-200/80 rounded-3xl shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-stone-100 text-stone-500 bg-stone-50/50">
                <th className="p-4 font-semibold">Patient</th>
                <th className="p-4 font-semibold">Date & Time</th>
                <th className="p-4 font-semibold">Reason</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Room</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredAppointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-stone-50/60 transition">
                  <td className="p-4">
                    <div className="font-semibold text-stone-900">{apt.patient.name}</div>
                    <div className="text-xs text-stone-400">Age: {apt.patient.age}</div>
                  </td>
                  <td className="p-4 text-stone-700">
                    <div>{new Date(apt.startsAt).toLocaleDateString()}</div>
                    <div className="text-xs text-stone-400">{new Date(apt.startsAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </td>
                  <td className="p-4 text-stone-700">{apt.reason}</td>
                  <td className="p-4">
                    <span className={`inline-block px-3 py-1 text-xs rounded-full capitalize font-semibold ${
                      apt.status === 'confirmed' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' :
                      apt.status === 'pending' ? 'bg-amber-50 text-amber-800 border border-amber-200' :
                      'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="p-4 text-stone-500">{apt.room}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}