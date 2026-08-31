import { doctors } from "@/lib/mock-data/doctors";
import { initialSlots } from "@/lib/mock-data/slots";

export default async function DoctorDetailPortal({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  // Combine default mock doctors and any locally registered doctors
  let allDoctors = [...doctors];
  if (typeof window !== "undefined") {
    const localDocs = JSON.parse(localStorage.getItem("schedula_doctors") || "[]");
    allDoctors = [...allDoctors, ...localDocs];
  }

  const doctor = allDoctors.find(d => d.id === resolvedParams.id) || allDoctors[0];

  // Get slots from localStorage or fallback to initial slots
  let allSlots = initialSlots;
  if (typeof window !== "undefined") {
    const localSlots = JSON.parse(localStorage.getItem("schedula_slots") || "[]");
    allSlots = [...allSlots, ...localSlots];
  }

  const availableSlots = allSlots.filter((s: any) => s.doctorId === doctor.id && !s.isBooked);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white border border-stone-200/80 p-6 rounded-3xl shadow-sm space-y-2">
          <span className="inline-block px-3 py-1 bg-amber-50 text-amber-800 text-[11px] font-semibold rounded-full uppercase tracking-wider border border-amber-200/60 mb-1">
            Clinician Profile
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">{doctor.name}</h1>
          <p className="text-amber-800 text-sm font-semibold">{doctor.specialty} • Consultation Fee: ${doctor.consultationFee}</p>
          <p className="text-stone-500 text-sm mt-2">{doctor.bio || "Verified medical practitioner available for online and in-person consultations."}</p>
        </div>

        <div className="bg-white border border-stone-200/80 p-6 rounded-3xl shadow-sm space-y-4">
          <div>
            <h2 className="text-lg font-bold text-stone-900">Select an Unbooked Slot to Book</h2>
            <p className="text-xs text-stone-500 mt-0.5">Choose an open consultation time block from the available schedule.</p>
          </div>

          {availableSlots.length === 0 ? (
            <p className="text-stone-400 text-sm py-4 text-center">No available slots currently listed for this clinician.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {availableSlots.map((slot: any) => (
                <button key={slot.id} className="p-3 bg-white hover:bg-stone-50 border border-stone-200 rounded-2xl text-center transition group shadow-xs">
                  <div className="text-xs text-stone-400 font-medium">{slot.date}</div>
                  <div className="text-sm font-bold text-stone-900 mt-1">{slot.startTime} - {slot.endTime}</div>
                  <div className="text-[10px] text-stone-500 group-hover:text-amber-800 mt-2 font-semibold transition">Book Appointment</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}