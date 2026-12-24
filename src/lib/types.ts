export type Village = { id: string; name: string; district: string; province: string; maps_url: string | null };
export type HostSummary = { id: string; name: string; bio: string; skills: string[]; languages: string[]; photo_url: string | null; village: Village | null };
export type ExperiencePhoto = { url: string; order: number };
export type ExperienceReview = { rating: number; review: string; guest_name: string; created_at: string };
export type Experience = {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  learn: string[];
  take_home: string[];
  price: number;
  extra_hour_price: number;
  benefits: string[];
  rating_average: number;
  review_count: number;
  reviews: ExperienceReview[];
  duration_hours: number;
  meeting_point: string;
  host: HostSummary | null;
  photos: ExperiencePhoto[];
};
export type Slot = { id: string; starts_at: string; quota: number; booked_pax: number; is_blocked: boolean };
export type BookingStatus = {
  code: string; status: string; guest_name: string; pax: number; unit_price: number; total: number;
  commission: number; created_at: string; experience_title: string; host_name: string; host_phone: string; starts_at: string;
  payment_status: string; payment_qr_url: string | null; experience_id: string; extra_hours: number; extra_fee: number;
};
