import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from "typeorm"
import { User } from "./User"
import { OrderItem } from "./OrderItem"

export enum OrderStatus {
    PENDING = "pending",
    PROCESSING = "processing",
    SHIPPED = "shipped",
    DELIVERED = "delivered",
    CANCELLED = "cancelled"
}

@Entity()
export class Order {

    @PrimaryGeneratedColumn()
    id: number

    @Column({
        type: "enum",
        enum: OrderStatus,
        default: OrderStatus.PENDING
    })
    status: OrderStatus

    @Column("decimal", { precision: 10, scale: 2 })
    totalAmount: number

    @Column({ nullable: true })
    shippingAddress: string

    @Column("text", { nullable: true })
    notes: string

    @ManyToOne(() => User, user => user.orders)
    user: User

    @OneToMany(() => OrderItem, orderItem => orderItem.order, {
        cascade: true
    })
    items: OrderItem[]

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

}
