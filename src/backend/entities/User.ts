import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from "typeorm";
import { UserRole } from "./user-role";

@Entity("User")
@Index("UQ_User_tenant_email", ["tenant_id", "email"], { unique: true })
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid")
  tenant_id: string;

  @Column("varchar")
  email: string;

  @Column("varchar", { select: false })
  password: string;

  @Column("varchar", { nullable: true })
  name: string | null;

  @Column({ type: "enum", enum: UserRole, default: UserRole.USER })
  role: UserRole;

  @Column("boolean", { default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}