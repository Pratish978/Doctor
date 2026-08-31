import { TimeSlot } from "@/types/slot";

export let initialSlots: TimeSlot[] = [
  { id: "slot-1", doctorId: "doc-1", date: "2026-09-05", startTime: "09:00", endTime: "09:30", isBooked: false },
  { id: "slot-2", doctorId: "doc-1", date: "2026-09-05", startTime: "09:30", endTime: "10:00", isBooked: true },
  { id: "slot-3", doctorId: "doc-1", date: "2026-09-05", startTime: "10:00", endTime: "10:30", isBooked: false },
  { id: "slot-4", doctorId: "doc-2", date: "2026-09-05", startTime: "11:00", endTime: "11:30", isBooked: false }
];