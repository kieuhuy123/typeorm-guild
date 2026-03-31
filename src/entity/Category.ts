import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm"
import { Product } from "./Product"

@Entity()
export class Category {

    @PrimaryGeneratedColumn()
    id: number

    @Column({ length: 100, unique: true })
    name: string

    @Column("text", { nullable: true })
    description: string

    @Column({ default: true })
    isActive: boolean

    @OneToMany(() => Product, product => product.category, {
        cascade: true
    })
    products: Product[]

}
