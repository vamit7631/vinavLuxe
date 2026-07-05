export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "admin" | "customer";
  address?: string;
  phone?: string;
}
