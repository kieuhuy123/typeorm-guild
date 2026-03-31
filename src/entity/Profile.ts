import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from "typeorm"
import { User } from "./User"

@Entity()
export class Profile {

    @PrimaryGeneratedColumn()
    id: number

    @Column({ nullable: true })
    avatar: string

    @Column("text", { nullable: true })
    bio: string

    @Column({ nullable: true })
    phone: string

    @Column({ nullable: true })
    address: string

    @Column({ nullable: true })
    city: string

    @Column({ nullable: true })
    country: string

    @Column({ type: "date", nullable: true })
    dateOfBirth: Date

    @OneToOne(() => User, user => user.profile)
    @JoinColumn()
    user: User

}
