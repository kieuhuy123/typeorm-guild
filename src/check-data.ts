import { AppDataSource } from "./data-source"
import { User } from "./entity/User"
import { Profile } from "./entity/Profile"
import { Category } from "./entity/Category"
import { Product } from "./entity/Product"
import { Order } from "./entity/Order"
import { OrderItem } from "./entity/OrderItem"

async function checkData() {
    console.log("\n🔍 Kiểm tra dữ liệu trong database...\n")

    try {
        // Đếm users
        const userCount = await AppDataSource.manager.count(User)
        console.log(`👥 Users: ${userCount}`)

        if (userCount > 0) {
            const users = await AppDataSource.manager.find(User, { take: 3 })
            users.forEach(u => {
                console.log(`   - ${u.firstName} ${u.lastName} (${u.email})`)
            })
        }

        // Đếm profiles
        const profileCount = await AppDataSource.manager.count(Profile)
        console.log(`\n📋 Profiles: ${profileCount}`)

        if (profileCount > 0) {
            const profiles = await AppDataSource.manager.find(Profile, {
                take: 3,
                relations: ["user"]
            })
            profiles.forEach(p => {
                console.log(`   - ${p.user?.firstName} ${p.user?.lastName}: ${p.bio}`)
            })
        }

        // Đếm categories
        const categoryCount = await AppDataSource.manager.count(Category)
        console.log(`\n📂 Categories: ${categoryCount}`)

        if (categoryCount > 0) {
            const categories = await AppDataSource.manager.find(Category)
            categories.forEach(c => {
                console.log(`   - ${c.name}`)
            })
        }

        // Đếm products
        const productCount = await AppDataSource.manager.count(Product)
        console.log(`\n📦 Products: ${productCount}`)

        if (productCount > 0) {
            const products = await AppDataSource.manager.find(Product, {
                take: 5,
                relations: ["category"]
            })
            products.forEach(p => {
                console.log(`   - ${p.name}: ${p.price.toLocaleString()}đ (${p.category?.name})`)
            })
        }

        // Đếm orders
        const orderCount = await AppDataSource.manager.count(Order)
        console.log(`\n🛒 Orders: ${orderCount}`)

        if (orderCount > 0) {
            const orders = await AppDataSource.manager.find(Order, {
                take: 3,
                relations: ["user"]
            })
            orders.forEach(o => {
                console.log(`   - Order #${o.id}: ${o.status} - ${o.totalAmount.toLocaleString()}đ (${o.user?.email})`)
            })
        }

        // Đếm order items
        const orderItemCount = await AppDataSource.manager.count(OrderItem)
        console.log(`\n📝 Order Items: ${orderItemCount}`)

        if (orderItemCount > 0) {
            const orderItems = await AppDataSource.manager.find(OrderItem, {
                take: 5,
                relations: ["product"]
            })
            orderItems.forEach(oi => {
                console.log(`   - Order #${oi.orderId}: ${oi.product?.name} x${oi.quantity}`)
            })
        }

        console.log("\n" + "=".repeat(50))
        console.log("TỔNG KẾT:")
        console.log(`   Users: ${userCount}`)
        console.log(`   Profiles: ${profileCount}`)
        console.log(`   Categories: ${categoryCount}`)
        console.log(`   Products: ${productCount}`)
        console.log(`   Orders: ${orderCount}`)
        console.log(`   Order Items: ${orderItemCount}`)
        console.log("=".repeat(50) + "\n")

    } catch (error) {
        console.error("❌ Lỗi:", error)
    }
}

// Chạy
AppDataSource.initialize()
    .then(async () => {
        await checkData()
        await AppDataSource.destroy()
    })
    .catch(error => console.log(error))
