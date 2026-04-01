import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany } from "typeorm"
import { Profile } from "./Profile"
import { Order } from "./Order"
import { CCCD } from "./CCCD"
import { Feed } from "./feed"

@Entity()
export class User {

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    firstName: string

    @Column()
    lastName: string

    @Column()
    age: number

    @Column({ unique: true })
    email: string

    @Column({ default: true })
    isActive: boolean

    @OneToOne(() => Profile, profile => profile.user, {
        cascade: true,
        onDelete: "CASCADE"
    })
    profile: Profile

    @OneToMany(() => Order, order => order.user, {
        cascade: true,
        onDelete: "CASCADE"
    })
    orders: Order[]

    @OneToOne(() => CCCD, (cccd) => cccd.user)
    cccd: CCCD

    @OneToMany(() => Feed, (feed) => feed.user, {
        cascade: true
    })
    feeds: Feed[]
}
