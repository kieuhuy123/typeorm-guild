import { AppDataSource } from "./data-source"
import { User } from "./entity/User"
import { Profile } from "./entity/Profile"
import { Category } from "./entity/Category"
import { Product } from "./entity/Product"
import { Order, OrderStatus } from "./entity/Order"
import { OrderItem } from "./entity/OrderItem"

// Hàm test CRUD cho các entity
export async function runExamples() {
    console.log("\n========== BẮT ĐẦU CHẠY CÁC VÍ DỤ TYPEORM ==========\n")

    // ========== 1. TẠO USER VÀ PROFILE (One-to-One) ==========
    console.log("1. Tạo User và Profile (One-to-One relationship)...")

    const user = new User()
    user.firstName = "Nguyễn"
    user.lastName = "Văn A"
    user.age = 25
    user.email = "nguyenvana@example.com"

    const profile = new Profile()
    profile.bio = "Tôi là developer"
    profile.phone = "0123456789"
    profile.address = "123 Đường ABC"
    profile.city = "Hà Nội"
    profile.country = "Việt Nam"
    profile.user = user

    await AppDataSource.manager.save(profile)
    console.log("✓ Đã tạo User với Profile, ID:", user.id)

    // ========== 2. TẠO CATEGORY VÀ PRODUCT (One-to-Many) ==========
    console.log("\n2. Tạo Category và Products (One-to-Many relationship)...")

    const category = new Category()
    category.name = "Điện thoại"
    category.description = "Các sản phẩm điện thoại di động"

    const product1 = new Product()
    product1.name = "iPhone 15 Pro"
    product1.description = "Điện thoại cao cấp của Apple"
    product1.price = 29999000
    product1.stock = 50
    product1.category = category

    const product2 = new Product()
    product2.name = "Samsung Galaxy S24"
    product2.description = "Điện thoại flagship của Samsung"
    product2.price = 25999000
    product2.stock = 30
    product2.category = category

    await AppDataSource.manager.save(category)
    await AppDataSource.manager.save([product1, product2])
    console.log("✓ Đã tạo Category và 2 Products")

    // ========== 3. TẠO ORDER VÀ ORDER ITEMS ==========
    console.log("\n3. Tạo Order với OrderItems...")

    const order = new Order()
    order.user = user
    order.status = OrderStatus.PENDING
    order.shippingAddress = "123 Đường ABC, Hà Nội"
    order.totalAmount = 0

    await AppDataSource.manager.save(order)

    const orderItem1 = new OrderItem()
    orderItem1.orderId = order.id
    orderItem1.productId = product1.id
    orderItem1.order = order
    orderItem1.product = product1
    orderItem1.quantity = 1
    orderItem1.price = product1.price
    orderItem1.subtotal = product1.price * 1

    const orderItem2 = new OrderItem()
    orderItem2.orderId = order.id
    orderItem2.productId = product2.id
    orderItem2.order = order
    orderItem2.product = product2
    orderItem2.quantity = 2
    orderItem2.price = product2.price
    orderItem2.subtotal = product2.price * 2

    await AppDataSource.manager.save([orderItem1, orderItem2])

    order.totalAmount = orderItem1.subtotal + orderItem2.subtotal
    await AppDataSource.manager.save(order)

    console.log("✓ Đã tạo Order với 2 OrderItems, tổng tiền:", order.totalAmount)

    // ========== 4. ĐỌC DỮ LIỆU VỚI RELATIONS ==========
    console.log("\n4. Đọc dữ liệu với relations...")

    // Lấy user kèm profile và orders
    const userWithRelations = await AppDataSource.manager.findOne(User, {
        where: { id: user.id },
        relations: ["profile", "orders", "orders.items", "orders.items.product"]
    })

    console.log("\n📋 User info:")
    console.log(`   - Tên: ${userWithRelations.firstName} ${userWithRelations.lastName}`)
    console.log(`   - Email: ${userWithRelations.email}`)
    console.log(`   - Bio: ${userWithRelations.profile?.bio}`)
    console.log(`   - Số đơn hàng: ${userWithRelations.orders?.length}`)

    // Lấy category kèm products
    const categoryWithProducts = await AppDataSource.manager.findOne(Category, {
        where: { id: category.id },
        relations: ["products"]
    })

    console.log("\n📦 Category info:")
    console.log(`   - Tên: ${categoryWithProducts.name}`)
    console.log(`   - Số sản phẩm: ${categoryWithProducts.products?.length}`)
    categoryWithProducts.products?.forEach(p => {
        console.log(`     • ${p.name} - ${p.price.toLocaleString()}đ`)
    })

    // ========== 5. CẬP NHẬT DỮ LIỆU ==========
    console.log("\n5. Cập nhật dữ liệu...")

    product1.stock = 45
    product1.price = 28999000
    await AppDataSource.manager.save(product1)
    console.log("✓ Đã cập nhật Product:", product1.name)

    order.status = OrderStatus.PROCESSING
    await AppDataSource.manager.save(order)
    console.log("✓ Đã cập nhật Order status:", order.status)

    // ========== 6. TÌM KIẾM VỚI ĐIỀU KIỆN ==========
    console.log("\n6. Tìm kiếm với điều kiện...")

    // Tìm product có giá > 20 triệu
    const expensiveProducts = await AppDataSource.manager
        .createQueryBuilder(Product, "product")
        .where("product.price > :price", { price: 20000000 })
        .andWhere("product.isActive = :active", { active: true })
        .leftJoinAndSelect("product.category", "category")
        .getMany()

    console.log("\n💰 Sản phẩm giá > 20 triệu:")
    expensiveProducts.forEach(p => {
        console.log(`   - ${p.name}: ${p.price.toLocaleString()}đ (${p.category?.name})`)
    })

    // Đếm số order theo status
    const orderCount = await AppDataSource.manager
        .createQueryBuilder(Order, "order")
        .select("order.status", "status")
        .addSelect("COUNT(*)", "count")
        .groupBy("order.status")
        .getRawMany()

    console.log("\n📊 Thống kê đơn hàng:")
    orderCount.forEach(o => {
        console.log(`   - ${o.status}: ${o.count} đơn`)
    })

    // ========== 7. XÓA DỮ LIỆU ==========
    console.log("\n7. Demo xóa dữ liệu...")

    // Tạo user tạm để xóa
    const tempUser = new User()
    tempUser.firstName = "Temp"
    tempUser.lastName = "User"
    tempUser.age = 20
    tempUser.email = "temp@example.com"
    await AppDataSource.manager.save(tempUser)
    console.log("✓ Tạo user tạm, ID:", tempUser.id)

    // Xóa user
    await AppDataSource.manager.delete(User, tempUser.id)
    console.log("✓ Đã xóa user tạm")

    console.log("\n========== HOÀN THÀNH TẤT CẢ VÍ DỤ ==========\n")
}

// Chạy nếu file được gọi trực tiếp
if (require.main === module) {
    AppDataSource.initialize()
        .then(async () => {
            await runExamples()
            await AppDataSource.destroy()
        })
        .catch(error => console.log(error))
}
