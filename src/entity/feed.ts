import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm"
import { User } from "./User"

@Entity()
export class Feed {
    // ONE TO MANY
    @PrimaryGeneratedColumn()
    id: number

    @Column({
        length: 255
    })
    feed_name: string

    @ManyToOne(() => User, {
        onDelete: "CASCADE"
    })
    user: User
}
