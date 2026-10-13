import { Entity, PrimaryGeneratedColumn, Column, OneToMany, Index, type Relation } from "typeorm";
import { Product } from "./Product";

@Entity("categories")
@Index("UQ_categories_tenant_slug", ["tenant_id", "slug"], { unique: true })
export class Category {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid")
  tenant_id: string;

  @Column("varchar")
  name: string;

  @Column("varchar")
  slug: string;

  @Column({ type: "text", nullable: true })
  image: string | null;

  @Column({ type: "boolean", default: true, nullable: true })
  is_active: boolean | null;

  @OneToMany(() => Product, (product) => product.category)
  products: Relation<Product[]>;
}