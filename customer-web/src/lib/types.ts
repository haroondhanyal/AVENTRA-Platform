export type User = {
  id: string;
  email: string;
  display_name: string | null;
  phone_number?: string | null;
  status: string;
  email_verified: boolean;
  roles: string[];
  country_code?: string | null;
  province?: string | null;
  city?: string | null;
  avatar_style?: string;
  preferred_language?: string;
};

export type Country = { code: string; name: string; flag?: string; phone_code?: string; currency: string; time_zone: string; languages: string[] };
export type LocationOption = { id: string; name: string; type: string };

export type Committee = {
  id: string;
  name: string;
  description: string;
  location: string;
  country_code?: string;
  region?: string;
  contribution_amount: string;
  currency: string;
  frequency: string;
  duration: number;
  member_capacity: number;
  available_seats: number;
  start_date: string;
  organizer_name: string;
  organizer_verified: boolean;
  terms: string;
  status: string;
  demo_record?: boolean;
};

export type PageResult<T> = {
  items: T[];
  page: number;
  page_size: number;
  total: number;
};

export type MembershipApplication = {
  id: string;
  committee_id: string;
  committee_name: string;
  user_id: string;
  status: string;
  message: string | null;
  created_at: number;
  demo_record?: boolean;
};

export type SupportTicket = {
  id: string;
  category: string;
  subject: string;
  message: string;
  status: string;
  created_at: number;
  demo_record?: boolean;
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  created_at: number;
  read: boolean;
  demo_record?: boolean;
};

export type NotificationPreferences = { in_app_enabled: boolean };

export type Payment = {
  id: string;
  amount: string;
  currency: string;
  status: string;
  created_at: number;
  reference: string | null;
  demo_record?: boolean;
  customer_name?: string | null;
  customer_email?: string | null;
  committee_name?: string | null;
};
