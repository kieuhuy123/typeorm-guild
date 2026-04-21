import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm"
import { Tag } from "./Tag"

@Entity()
export class Post {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    title: string

    @JoinTable({
        name: "post_tags_001",
    })
    @ManyToMany(() => Tag, (tag) => tag.posts, {
        cascade: true
    })
    tags: Tag[]

}
