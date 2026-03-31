import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm"
import { Category } from "./Category"

@Entity()
export class Product {

    @PrimaryGeneratedColumn()
    id: number

    @Column({ length: 200 })
    name: string

    @Column("text", { nullable: true })
    description: string

    @Column("decimal", { precision: 10, scale: 2, default: 0 })
    price: number

    @Column({ default: 0 })
    stock: number

    @Column({ default: true })
    isActive: boolean

    @Column({ nullable: true })
    imageUrl: string

    @ManyToOne(() => Category, category => category.products, {
        nullable: true,
        onDelete: "SET NULL"
    })
    category: Category

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

}
