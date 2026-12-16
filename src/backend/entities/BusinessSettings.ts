import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { StoreDesignConfig } from "@/lib/store-design";

@Entity("business_settings")
export class BusinessSettings {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("varchar", { unique: true, default: "localhost" })
  domain: string;

  @Column("boolean", { default: true })
  is_active: boolean;

  @Column("varchar", { default: "Mi tienda" })
  business_name: string;

  @Column("varchar", { nullable: true })
  whatsapp_number: string | null;

  @Column("varchar", { nullable: true })
  instagram_url: string | null;

  @Column("boolean", { default: true })
  show_instagram: boolean;

  @Column("varchar", { nullable: true })
  facebook_url: string | null;

  @Column("boolean", { default: true })
  show_facebook: boolean;

  @Column("text", { nullable: true })
  business_hours: string | null;

  @Column("text", { nullable: true })
  address: string | null;

  @Column("text", { nullable: true })
  description: string | null;

  @Column("boolean", { default: true })
  show_promociones: boolean;

  @Column("boolean", { default: true })
  show_historia: boolean;

  @Column("boolean", { default: true })
  show_destacados: boolean;

  @Column("boolean", { default: true })
  show_proceso: boolean;

  @Column("boolean", { default: true })
  show_galeria: boolean;

  @Column("boolean", { default: true })
  show_testimonios: boolean;

  @Column("boolean", { default: false })
  show_puntuaciones: boolean;

  @Column("boolean", { default: true })
  show_negocio: boolean;

  @Column("boolean", { default: true })
  show_contacto: boolean;

  // Free-form jsonb; the shape (brand/theme/layout) is validated in the application
  // (src/lib/store-design.ts), not by fixed columns. Default '{}' keeps existing rows
  // unchanged: the resolver fills neutral defaults.
  @Column("jsonb", { default: () => "'{}'" })
  design_config: StoreDesignConfig;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}