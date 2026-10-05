import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn, type Relation } from "typeorm";
import { Product } from "./Product";

@Entity("promotions")
export class Promotion {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid")
  tenant_id: string;

  @Column("varchar")
  title: string;

  @Column("text")
  description: string;

  @Column("text", { nullable: true })
  detail: string | null;

  @Column("text", { nullable: true })
  image_url: string | null;

  @Column("text", { nullable: true })
  image_alt: string | null;

  @Column("varchar", { default: "/catalogo" })
  href: string;

  @Column("varchar", { default: "Ver productos" })
  cta_text: string;

  @Column("boolean", { default: true })
  is_active: boolean;

  @Column("int", { default: 0 })
  sort_order: number;

  @Column("decimal", { precision: 5, scale: 2, default: 0 })
  discount_percent: number;

  @Column("uuid", { nullable: true })
  category_id: string | null;

  @ManyToMany(() => Product, (product) => product.promotions)
  @JoinTable({
    name: "promotion_products",
    joinColumn: { name: "promotion_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "product_id", referencedColumnName: "id" },
  })
  products: Relation<Product[]>;
}