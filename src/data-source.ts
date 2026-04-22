import "reflect-metadata"
import { DataSource } from "typeorm"
import { User } from "./entity/User"
import { Profile } from "./entity/Profile"
import { Category } from "./entity/Category"
import { Product } from "./entity/Product"
import { Order } from "./entity/Order"
import { OrderItem } from "./entity/OrderItem"
import { Test } from "./entity/test"
import { CCCD } from "./entity/CCCD"
import { Feed } from "./entity/Feed"
import { Post } from "./entity/Post"
import { Tag } from "./entity/Tag"

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "lmsPass123",
    database: "typeorm-guide",
    synchronize: false ,
    logging: true,
    entities: [User, Profile, Category, Product, Order, OrderItem, Test, CCCD, Feed, Post, Tag],
    migrations: ["./src/migration/**.ts"],
    subscribers: [],
})
