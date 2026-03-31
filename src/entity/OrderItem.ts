import { Entity, Column, ManyToOne, PrimaryColumn } from "typeorm"
import { Order } from "./Order"
import { Product } from "./Product"

@Entity()
export class OrderItem {

    @PrimaryColumn()
    orderId: number

    @PrimaryColumn()
    productId: number

    @ManyToOne(() => Order, order => order.items, {
        onDelete: "CASCADE"
    })
    order: Order

    @ManyToOne(() => Product)
    product: Product

    @Column({ default: 1 })
    quantity: number

    @Column("decimal", { precision: 10, scale: 2 })
    price: number

    @Column("decimal", { precision: 10, scale: 2 })
    subtotal: number

}
