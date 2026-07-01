export interface Tour {
  id: string;
  name: string;
  price: number;
  duration: string;
  inclusions: string;
  description: string;
  category: string;
  cancelationPolicy: string;
  intrinsicallyPrivate?: boolean;
}

export interface Booking {
  id: string;
  tourId: string;
  tourName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string;
  size: number;
  isPrivate: boolean;
  totalPaid: number;
  createdAt: string;
  couponCode?: string | null;
  discountAmount?: number;
}

export interface Analytics {
  sales: number;
  visitors: number;
  bookingsCount: number;
  conversionRate: number;
  recentBookings: Booking[];
}

export interface CalendarSync {
  googleCalendar: string;
  outlookCalendar: string;
  iCal: string;
}
