import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm"
import { Tag } from "./Tag"

@Entity()
export class Post {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    title: string

    
    @ManyToMany(() => Tag, (tag) => tag.posts, {
        cascade: true
    })
    @JoinTable({
        name: "post_tags_001",
    })
    tags: Tag[]

}
