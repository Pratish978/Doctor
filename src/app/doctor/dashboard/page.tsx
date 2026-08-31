import { appointments } from "@/lib/mock-data/appointments";
import Link from "next/link";

export default function DoctorDashboardPage() {
  const upcoming = appointments.filter(a => a.status !== "cancelled");

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-stone-200 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 bg-amber-50 text-amber-800 text-[10px] font-semibold rounded-full uppercase tracking-wider border border-amber-200/60">
                Active Session
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-stone-900">Clinician Workspace Dashboard</h1>
            <p className="text-stone-500 text-sm mt-1">Dr. Anika Rao • General Medicine & Clinical Practice</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/portal/doctors" className="px-4 py-2 bg-white hover:bg-stone-50 border border-stone-300 rounded-xl text-sm font-semibold text-stone-700 shadow-sm transition">
              Doctors Directory
            </Link>
            <Link href="/doctor/profile" className="px-4 py-2 bg-white hover:bg-stone-50 border border-stone-300 rounded-xl text-sm font-semibold text-stone-700 shadow-sm transition">
              Manage Profile & Slots
            </Link>
            <Link href="/doctor/appointments" className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-sm font-semibold shadow-md transition">
              View All Appointments
            </Link>
          </div>
        </header>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-stone-200/80 p-6 rounded-3xl shadow-sm">
            <h3 className="text-stone-400 text-xs font-bold uppercase tracking-wider">Confirmed Appointments</h3>
            <p className="text-3xl font-extrabold mt-2 text-stone-900">
              {appointments.filter(a => a.status === 'confirmed').length}
            </p>
          </div>
          <div className="bg-white border border-stone-200/80 p-6 rounded-3xl shadow-sm">
            <h3 className="text-stone-400 text-xs font-bold uppercase tracking-wider">Pending Review</h3>
            <p className="text-3xl font-extrabold mt-2 text-amber-700">
              {appointments.filter(a => a.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white border border-stone-200/80 p-6 rounded-3xl shadow-sm">
            <h3 className="text-stone-400 text-xs font-bold uppercase tracking-wider">Total Active Queue</h3>
            <p className="text-3xl font-extrabold mt-2 text-stone-700">{upcoming.length}</p>
          </div>
        </div>

        {/* Upcoming Appointments Table */}
        <div className="bg-white border border-stone-200/80 rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-stone-100">
            <h2 className="text-lg font-bold text-stone-900">Upcoming Patient Queue</h2>
            <p className="text-xs text-stone-500 mt-0.5">Real-time schedule of incoming clinical appointments.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-100 text-stone-500 bg-stone-50/50">
                  <th className="p-4 font-semibold">Patient</th>
                  <th className="p-4 font-semibold">Time</th>
                  <th className="p-4 font-semibold">Reason</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Room</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {upcoming.map(apt => (
                  <tr key={apt.id} className="hover:bg-stone-50/60 transition">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-700 font-bold text-xs">
                        {apt.patient.initials}
                      </div>
                      <div>
                        <div className="font-semibold text-stone-900">{apt.patient.name}</div>
                        <div className="text-xs text-stone-400">Age: {apt.patient.age}</div>
                      </div>
                    </td>
                    <td className="p-4 text-stone-700">{new Date(apt.startsAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                    <td className="p-4 text-stone-700">{apt.reason}</td>
                    <td className="p-4">
                      <span className={`inline-block px-3 py-1 text-xs rounded-full capitalize font-semibold ${
                        apt.status === 'confirmed' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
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
    </div>
  );
}