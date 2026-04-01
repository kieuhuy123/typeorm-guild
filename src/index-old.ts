import { AppDataSource } from "./data-source"
import { CCCD } from "./entity/CCCD"
import { User } from "./entity/User"

AppDataSource.initialize().then(async () => {

    console.log("Inserting a new user into the database...")
    const user = new User()
    user.id = 28
    user.firstName = "Huy 1235"
    user.lastName = "Kieu"
    user.email = "huy123@gmail.com"
    user.age = 23
    await AppDataSource.manager.save(user)
    console.log("Saved a new user with id: " + user.id)


    // TODO: CCCD
    // const cccd = new CCCD()
    // cccd.cccd_no = "XX123456789"
    // cccd.user = user
    // await AppDataSource.manager.save(cccd)
    // Xóa CCCD cũ của user 16 nếu tồn tại
    // await AppDataSource.manager.delete(CCCD, { user: { id: 16 } })

    const cccds = await AppDataSource.manager.getRepository(CCCD)
    .createQueryBuilder("cd")
    .leftJoinAndSelect("cd.user", "us")
    .getMany()
      
    console.log('cccds ne::', cccds)


    // await AppDataSource.manager.delete(CCCD, 1)
    // await AppDataSource.manager.delete(User, 28)

    // console.log("Loading users from the database...")
    // const users = await AppDataSource.manager.find(User)
    // console.log("Loaded users: ", users)

   /*  TODO:  ADD */

    // await AppDataSource.manager.save(User, [
    //     { firstName: "John", lastName: "Doe", email: "john@gmail.com", age: 25 },
    //     { firstName: "Jane", lastName: "Smith", email: "jane@gmail.com", age: 30 }
    // ])

   /*  TODO: DELETE */

    // DELETE
    // console.log("Deleting user with id 1...")
    // const deleteResult = await AppDataSource.manager.delete(User, [21, 22])
    // console.log("Delete result:", deleteResult)

    // Remove
    // const u = new User()
    // u.id = 24
    // console.log("Remove  user with id 3...")
    // const removeResult = await AppDataSource.manager.remove(User, u)
    // console.log("Remove result:", removeResult)



     /* TODO: Find or findOne */

    // const users = await AppDataSource.manager.find(User)
    // console.log('Users ne::', users)


    // const findUser = await AppDataSource.manager.findBy(User, {age : 23})

    // console.log("findBy user ne", findUser)


    // const countUser = await AppDataSource.manager.count(User)
    // console.log("countUser  ne::", countUser)

    // const findOneUser = await AppDataSource.manager.findOne(User, {
    //     where : {
    //         age: 23
    //     },
    //     order: {
    //         age: "DESC"
    //     },
    //     select : {
    //         firstName: true,
    //         id: true,
    //         lastName: true
    //     }
    // })


    // console.log("findOneUser  ne::", findOneUser)

     /* TODO:  findOneOrFail */
     
    // const findOneOrFailUser = await AppDataSource.manager.findOneByOrFail(User, {
    //     age: 9
    // })

    // console.log('findOneOrFailUser:: ', findOneOrFailUser)


    // const users = await AppDataSource.manager.query('SELECT * FROM user WHERE id in(?)', [16])

    // console.log('users query ne::', users)


     /* TODO: Query Builder */
    // const queryBuilder = await AppDataSource.manager.createQueryBuilder()

    // const users = await queryBuilder.select('user')
    // .from(User, 'user')
    // .where("user.age = :age", {age: 23})
    // .getOne()

    // console.log('queryBuilder ne::',users)

    // console.log("Here you can setup and run express / fastify / any other framework.")


     /* TODO:  Transaction */
    
    // const transactionUser = await AppDataSource.manager.transaction(async t => {
    //     await t.save(User, {
    //         firstName: '999',
    //         lastName: "888",
    //         age: 28,
    //         email: 'hdz@gmail.com'
    //     })


    //      await t.save(User, {
    //         firstName: '999',
    //         lastName: "888",
    //         age: 1/8,
    //         email: 'hdz@gmail.com'
    //     })
    // })

    // console.log('transactionUser ne::', transactionUser)


    /*  TODO: Repository */

    // const repoUser = await AppDataSource.manager.getRepository(User).findOne({where:{ age: 23}})
    // console.log('repoUser ne::', repoUser)


}).catch(error => console.log(error))
