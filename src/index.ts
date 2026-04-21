import { EntityManager } from "typeorm"
import { AppDataSource } from "./data-source"

import { Post } from "./entity/Post"
import { Tag } from "./entity/Tag"
import { User } from "./entity/User"

AppDataSource.initialize().then(async () => {
      const entityManager = AppDataSource.manager

    // TODO: MANY TO MANY

    //  const p1 = new Post()
    //  p1.title = "Post 1"

    //  const p2 = new Post()
    //  p2.title = "Post 2"

    //  const p3 = new Post()
    //  p3.title = "Post 3"

    // //  new Tag
    // const t1 = new Tag()
    // t1.name = "java"

    // const t2 = new Tag()
    // t2.name = "Typescript"

    // p1.tags = [t1,t2]
    // p2.tags = [t1]
    // p3.tags = [t2]

    // save

  
    // await entityManager.save([t1, t2])
    // await entityManager.save([p1, p2, p3])

    // TODO: Find
    // const posts = await AppDataSource.manager.find(Post, {
    //     relations: {
    //         tags: true
    //     }
    // })


    // const posts = await entityManager.getRepository(Post)
    // .createQueryBuilder("p")
    // .leftJoinAndSelect("p.tags", "t")
    // .getMany()


    // console.log('posts ne', posts.map(post => ({
    //     id: post.id,
    //     title: post.title,
    //     tags: post.tags.map(tag => tag.name)
    // })))

    // TODO: update

    // const postToUpdate = await entityManager.findOne(Post, {
    //     where: {
    //         id: 4
    //     },
    //     relations: {
    //         tags: true
    //     }
    // })


    // if(postToUpdate) {
    //     postToUpdate.title = "Post 1 - updated"
    //     postToUpdate.tags = postToUpdate.tags.filter(tag => tag.name.includes("Typescript"))
    //     await entityManager.save(postToUpdate)
    // }


    // console.log('postToUpdate ne::', postToUpdate)

    // TODO: Delete
    // await entityManager.delete(Post,4)

    const tags = await entityManager.find(Tag, {
      relations: {
        posts: true
      }
    })

    console.log('tags ne::', tags)

}).catch(error => console.log(error))
