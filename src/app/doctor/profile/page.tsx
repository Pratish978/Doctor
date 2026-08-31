"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function DoctorProfilePage() {
  const [doctor, setDoctor] = useState<any>(null);
  const [slots, setSlots] = useState<any[]>([]);
  const [newSlot, setNewSlot] = useState({ date: "", startTime: "", endTime: "", isRecurring: false });
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const activeDoc = JSON.parse(localStorage.getItem("schedula_current_doctor") || "{}");
    setDoctor(activeDoc);

    const allSlots = JSON.parse(localStorage.getItem("schedula_slots") || "[]");
    setSlots(allSlots.filter((s: any) => s.doctorId === activeDoc.id));
  }, []);

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("schedula_current_doctor", JSON.stringify(doctor));
    setSuccessMsg("Profile updated successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleCreateSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSlot.date || !newSlot.startTime || !newSlot.endTime) return;

    const createdSlot = {
      id: `slot-${Date.now()}`,
      doctorId: doctor.id,
      ...newSlot,
      isBooked: false,
    };

    const allSlots = JSON.parse(localStorage.getItem("schedula_slots") || "[]");
    const updatedSlots = [...allSlots, createdSlot];
    localStorage.setItem("schedula_slots", JSON.stringify(updatedSlots));

    setSlots(updatedSlots.filter((s: any) => s.doctorId === doctor.id));
    setNewSlot({ date: "", startTime: "", endTime: "", isRecurring: false });
    setSuccessMsg("Time slot created successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleDeleteSlot = (slotId: string) => {
    const allSlots = JSON.parse(localStorage.getItem("schedula_slots") || "[]");
    const updatedSlots = allSlots.filter((s: any) => s.id !== slotId);
    localStorage.setItem("schedula_slots", JSON.stringify(updatedSlots));
    setSlots(updatedSlots.filter((s: any) => s.doctorId === doctor.id));
  };

  if (!doctor) return <div className="p-8 text-stone-500">Loading profile...</div>;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b border-stone-200 pb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-stone-900">Manage Profile & Availability</h1>
            <p className="text-stone-500 text-sm mt-1">Update your professional details and manage consultation slots.</p>
          </div>
          <Link href="/doctor/dashboard" className="px-4 py-2 bg-stone-900 text-white rounded-xl text-sm font-semibold shadow-sm hover:bg-stone-800 transition">
            Back to Dashboard
          </Link>
        </header>

        {successMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-xl font-medium">
            {successMsg}
          </div>
        )}

        {/* Profile Details Form */}
        <form onSubmit={handleProfileUpdate} className="bg-white border border-stone-200/80 p-6 rounded-3xl shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-stone-900">Professional Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-stone-700">Full Name</label>
              <input
                type="text"
                value={doctor.name}
                onChange={(e) => setDoctor({ ...doctor, name: e.target.value })}
                className="w-full mt-1 px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Specialty</label>
              <input
                type="text"
                value={doctor.specialty}
                onChange={(e) => setDoctor({ ...doctor, specialty: e.target.value })}
                className="w-full mt-1 px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm"
              />
            </div>
          </div>
          <button type="submit" className="px-5 py-2.5 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-stone-800 transition">
            Save Profile Changes
          </button>
        </form>

        {/* Slot Creation & Management */}
        <div className="bg-white border border-stone-200/80 p-6 rounded-3xl shadow-sm space-y-6">
          <div>
            <h2 className="text-lg font-bold text-stone-900">Appointment Availability & Slots</h2>
            <p className="text-xs text-stone-500 mt-0.5">Create and review open time blocks for patient reservations.</p>
          </div>

          <form onSubmit={handleCreateSlot} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end bg-stone-50 p-4 rounded-2xl border border-stone-200/60">
            <div>
              <label className="text-xs font-semibold text-stone-700">Date</label>
              <input
                type="date"
                value={newSlot.date}
                onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Start Time</label>
              <input
                type="time"
                value={newSlot.startTime}
                onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">End Time</label>
              <input
                type="time"
                value={newSlot.endTime}
                onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs"
              />
            </div>
            <button type="submit" className="py-2 bg-amber-800 text-white rounded-xl text-xs font-semibold hover:bg-amber-900 transition">
              + Add Slot
            </button>
          </form>

          {/* Existing Slots Grid */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-stone-800">Your Created Slots</h3>
            {slots.length === 0 ? (
              <p className="text-stone-400 text-xs py-4 text-center">No active slots created yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {slots.map((slot: any) => (
                  <div key={slot.id} className="p-3 bg-white border border-stone-200 rounded-2xl flex justify-between items-center shadow-xs">
                    <div>
                      <div className="text-xs text-stone-400">{slot.date}</div>
                      <div className="text-xs font-bold text-stone-900 mt-0.5">{slot.startTime} - {slot.endTime}</div>
                      <span className={`inline-block mt-1 px-2 py-0.5 text-[10px] rounded-full font-semibold ${slot.isBooked ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800'}`}>
                        {slot.isBooked ? 'Booked' : 'Available'}
                      </span>
                    </div>
                    {!slot.isBooked && (
                      <button onClick={() => handleDeleteSlot(slot.id)} className="text-rose-600 hover:text-rose-800 text-xs font-semibold p-1">
                        Delete
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}