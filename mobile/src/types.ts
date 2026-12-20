export type User = {
  id: string;
  email: string;
  display_name: string | null;
  status: string;
  email_verified: boolean;
  roles: string[];
  country_code?: string | null;
  province?: string | null;
  city?: string | null;
  preferred_language?: string;
};

export type Committee = {
  id: string;
  name: string;
  description: string;
  location: string;
  contribution_amount: string;
  currency: string;
  frequency: string;
  duration: number;
  member_capacity: number;
  available_seats: number;
  start_date: string;
  contribution_due_day?: number;
  collection_cutoff_day?: number;
  payout_order?: string;
  organizer_name: string;
  organizer_verified: boolean;
  terms: string;
  status: string;
  offline_cache?: boolean;
};

export type PageResult<T> = { items: T[]; total: number; offline_cache?: boolean };

export type Application = {
  id: string;
  committee_id: string;
  committee_name: string;
  status: string;
  message: string | null;
  created_at: number;
};

export type Payment = { id: string; amount: string; currency: string; status: string; created_at: number; reference: string | null };
export type Payout = { id: string; amount: string; currency: string; status: string; created_at?: number; expected_at?: number; reference?: string | null };
export type Notification = { id: string; title: string; message: string; created_at: number; read: boolean };
export type NotificationPreferences = { in_app_enabled: boolean };
export type Country = { code: string; name: string; currency: string; time_zone: string; languages: string[] };
export type LocationOption = { id: string; name: string; type: string };
