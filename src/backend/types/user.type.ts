import { UserRole } from "@/backend/entities/user-role";

export interface UserDTO {
  id: string;
  tenant_id: string;
  email: string;
  name: string | null;
  role: UserRole;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}
