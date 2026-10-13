import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, type Relation } from "typeorm";
import { Product } from "./Product"; 

@Entity("product_images")
export class ProductImage {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid")
  tenant_id: string;

  @Column("uuid")
  product_id: string;

  @Column("text")
  url: string;

  @Column({ type: "boolean", default: false, nullable: true })
  is_representative: boolean | null;

  @Column("int", { default: 0 })
  sort_order: number;

  @ManyToOne(() => Product, (product: Product) => product.product_images, {
    onDelete: "CASCADE",
    onUpdate: "NO ACTION"
  })
  @JoinColumn({ name: "product_id" })
  product: Relation<Product>;
}