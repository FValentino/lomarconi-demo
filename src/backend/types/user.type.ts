import { UserRole } from "@/backend/entities/user-role";

export interface UserDTO {
  id: string;
  tenant_id: string;
  email: string;
  name: string | null;
  role: UserRole;
  is_active: boolean;
  session_version: number;
  created_at: Date;
  updated_at: Date;
}
