import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Entity("password_reset_tokens")
@Index("UQ_password_reset_tokens_hash", ["token_hash"], { unique: true })
@Index("IDX_password_reset_tokens_tenant", ["tenant_id"])
export class PasswordResetToken {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid")
  tenant_id: string;

  @Column("uuid")
  user_id: string;

  @Column("char", { length: 64 })
  token_hash: string;

  @Column("timestamptz")
  expires_at: Date;

  @Column("timestamptz", { nullable: true })
  used_at: Date | null;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;
}