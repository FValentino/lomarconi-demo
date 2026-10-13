import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, ManyToMany, JoinColumn, Index, type Relation } from "typeorm";
import { Category } from "./Category";
import { ProductImage } from "./ProductImage";
import { Promotion } from "./Promotion";

@Entity("products")
@Index("UQ_products_tenant_slug", ["tenant_id", "slug"], { unique: true })
@Index("UQ_products_tenant_submission", ["tenant_id", "submission_id"], { unique: true, where: '"submission_id" IS NOT NULL' })
export class Product {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("uuid")
  tenant_id: string;

  @Column("varchar")
  name: string;

  @Column("text")
  description: string;

  @Column("decimal", { precision: 12, scale: 2 })
  price: number;

  @Column("int", { default: 0, nullable: true })
  stock: number;

  @Column("uuid")
  category_id: string;

  @Column("boolean", { default: true, nullable: true })
  is_active: boolean;

  @Column("boolean", { default: false, nullable: true })
  is_feature: boolean;

  @Column("boolean", { default: false, nullable: true })
  in_sale: boolean;

  @Column("decimal", { precision: 5, scale: 2, default: 0, nullable: true })
  sale: number;

  @Column("varchar")
  slug: string;

  @Column("uuid", { nullable: true })
  submission_id: string | null;

  @ManyToOne(()=>Category, (category)=>category.products, { onDelete: 'CASCADE' })
  @JoinColumn({ name: "category_id" })
  category: Relation<Category>;


  @OneToMany(()=>ProductImage, (image: ProductImage) => image.product)
  product_images: Relation<ProductImage[]>;

  @ManyToMany(() => Promotion, (promotion) => promotion.products)
  promotions: Relation<Promotion[]>;
}