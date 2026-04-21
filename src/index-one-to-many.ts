import { AppDataSource } from "./data-source"
import { CCCD } from "./entity/CCCD"
import { Feed } from "./entity/Feed"
import { Post } from "./entity/Post"
import { Tag } from "./entity/Tag"
import { User } from "./entity/User"

AppDataSource.initialize().then(async () => {
    // ONE TO MANY
    // Feed
    // const f1 = new Feed()
    // f1.feed_name = "Feed 01..."

    // const f2 = new Feed()
    // f2.feed_name = "Feed 02..."



    // const f3 = new Feed()
    // f3.feed_name = "Feed 03..."


    // const user = new User()
    // user.id = 29
    // user.firstName = "hdz"
    // user.lastName = "123"
    // user.email = "huy1234@gmail.com"
    // user.age = 23
    // user.feeds = [f1,f2,f3]
    
    // await AppDataSource.manager.save(user)

    // TODO: Find

    // const users = await AppDataSource.manager.find(User, {
    //     relations : {
    //         feeds: true
    //     }
    // })

    // const users = await AppDataSource.manager.getRepository(User)
    // .createQueryBuilder("user")
    // .leftJoinAndSelect("user.feeds", "f")
    // .getMany()

    // console.log('users ne::', users)
    // console.log('Feed ne::', users.map(u => u.feeds))

    // TODO: delete

    // await AppDataSource.manager.delete(User, 29)


}).catch(error => console.log(error))
