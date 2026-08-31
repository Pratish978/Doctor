import { doctors } from "@/lib/mock-data/doctors";
import Link from "next/link";

export default function PortalDoctorList() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <span className="inline-block px-3 py-1 bg-amber-50 text-amber-800 text-[11px] font-semibold rounded-full uppercase tracking-wider border border-amber-200/60 mb-2">
            Clinical Network
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">Available Specialists</h1>
          <p className="text-stone-500 text-sm mt-1">Browse verified practitioners and select a professional to view open consultation slots.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {doctors.map(doc => (
            <div key={doc.id} className="bg-white border border-stone-200/80 p-6 rounded-3xl shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-stone-900">{doc.name}</h2>
                <p className="text-amber-800 text-xs font-semibold">{doc.specialty}</p>
              </div>
              <p className="text-stone-500 text-sm line-clamp-2">{doc.bio}</p>
              <Link href={`/portal/doctors/${doc.id}`} className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-center font-semibold text-sm shadow-md transition">
                View Available Slots & Book
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}