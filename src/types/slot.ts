export type TimeSlot = {
  id: string;
  doctorId: string;
  date: string;       
  startTime: string;  
  endTime: string;    
  isBooked: boolean;
  isRecurring?: boolean;
};