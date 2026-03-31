import { AppDataSource } from "./data-source"
import { User } from "./entity/User"
import { Profile } from "./entity/Profile"
import { Category } from "./entity/Category"
import { Product } from "./entity/Product"
import { Order, OrderStatus } from "./entity/Order"
import { OrderItem } from "./entity/OrderItem"

export async function seedDatabase() {
    console.log("🌱 Bắt đầu seed database...\n")

    try {
        // ========== 1. XÓA DỮ LIỆU CŨ ==========
        console.log("🗑️  Xóa dữ liệu cũ...")
        await AppDataSource.manager.delete(OrderItem, {})
        await AppDataSource.manager.delete(Order, {})
        await AppDataSource.manager.delete(Product, {})
        await AppDataSource.manager.delete(Category, {})
        await AppDataSource.manager.delete(Profile, {})
        await AppDataSource.manager.delete(User, {})
        console.log("✓ Đã xóa dữ liệu cũ\n")

        // ========== 2. TẠO USERS VÀ PROFILES ==========
        console.log("👥 Tạo Users và Profiles...")

        const users: User[] = []
        const profiles: Profile[] = []

        const userData = [
            {
                firstName: "Nguyễn", lastName: "Văn A", age: 25, email: "nguyenvana@example.com",
                bio: "Tôi là developer", phone: "0123456789", city: "Hà Nội"
            },
            {
                firstName: "Trần", lastName: "Thị B", age: 28, email: "tranthib@example.com",
                bio: "Designer chuyên nghiệp", phone: "0987654321", city: "TP.HCM"
            },
            {
                firstName: "Lê", lastName: "Văn C", age: 30, email: "levanc@example.com",
                bio: "Product Manager", phone: "0912345678", city: "Đà Nẵng"
            },
            {
                firstName: "Phạm", lastName: "Thị D", age: 22, email: "phamthid@example.com",
                bio: "Marketing Specialist", phone: "0909123456", city: "Hà Nội"
            },
            {
                firstName: "Hoàng", lastName: "Văn E", age: 35, email: "hoangvane@example.com",
                bio: "CEO & Founder", phone: "0988777666", city: "TP.HCM"
            }
        ]

        for (const data of userData) {
            const user = new User()
            user.firstName = data.firstName
            user.lastName = data.lastName
            user.age = data.age
            user.email = data.email
            user.isActive = true

            // Lưu user trước để có ID
            await AppDataSource.manager.save(user)
            users.push(user)

            const profile = new Profile()
            profile.bio = data.bio
            profile.phone = data.phone
            profile.city = data.city
            profile.country = "Việt Nam"
            profile.address = "123 Đường ABC"
            profile.user = user

            // Lưu profile sau khi user đã có ID
            await AppDataSource.manager.save(profile)
            profiles.push(profile)
        }
        console.log(`✓ Đã tạo ${users.length} users và profiles\n`)

        // ========== 3. TẠO CATEGORIES ==========
        console.log("📂 Tạo Categories...")

        const categories: Category[] = []
        const categoryData = [
            { name: "Điện thoại", description: "Các sản phẩm điện thoại di động" },
            { name: "Laptop", description: "Máy tính xách tay" },
            { name: "Tablet", description: "Máy tính bảng" },
            { name: "Phụ kiện", description: "Phụ kiện công nghệ" },
            { name: "Smart Watch", description: "Đồng hồ thông minh" }
        ]

        for (const data of categoryData) {
            const category = new Category()
            category.name = data.name
            category.description = data.description
            category.isActive = true
            categories.push(category)
        }

        await AppDataSource.manager.save(categories)
        console.log(`✓ Đã tạo ${categories.length} categories\n`)

        // ========== 4. TẠO PRODUCTS ==========
        console.log("📦 Tạo Products...")

        const products: Product[] = []

        // Điện thoại
        const phoneProducts = [
            { name: "iPhone 15 Pro Max", description: "Điện thoại cao cấp của Apple với chip A17 Pro", price: 29990000, stock: 50 },
            { name: "iPhone 15 Pro", description: "Điện thoại flagship với camera 48MP", price: 25990000, stock: 60 },
            { name: "Samsung Galaxy S24 Ultra", description: "Flagship của Samsung với S Pen", price: 27990000, stock: 45 },
            { name: "Samsung Galaxy S24", description: "Điện thoại flagship tầm trung", price: 19990000, stock: 70 },
            { name: "Xiaomi 14 Pro", description: "Flagship của Xiaomi với Snapdragon 8 Gen 3", price: 15990000, stock: 80 }
        ]

        for (const data of phoneProducts) {
            const product = new Product()
            product.name = data.name
            product.description = data.description
            product.price = data.price
            product.stock = data.stock
            product.isActive = true
            product.category = categories[0] // Điện thoại
            product.imageUrl = `https://placeholder.com/product/${products.length + 1}.jpg`
            products.push(product)
        }

        // Laptop
        const laptopProducts = [
            { name: "MacBook Pro 16 M3", description: "Laptop cao cấp cho developer", price: 59990000, stock: 30 },
            { name: "MacBook Air M2", description: "Laptop mỏng nhẹ cho sinh viên", price: 27990000, stock: 50 },
            { name: "Dell XPS 15", description: "Laptop Windows cao cấp", price: 45990000, stock: 25 },
            { name: "Lenovo ThinkPad X1", description: "Laptop doanh nhân chuyên nghiệp", price: 35990000, stock: 40 },
            { name: "ASUS ROG Zephyrus G14", description: "Laptop gaming mỏng nhẹ", price: 38990000, stock: 35 }
        ]

        for (const data of laptopProducts) {
            const product = new Product()
            product.name = data.name
            product.description = data.description
            product.price = data.price
            product.stock = data.stock
            product.isActive = true
            product.category = categories[1] // Laptop
            product.imageUrl = `https://placeholder.com/product/${products.length + 1}.jpg`
            products.push(product)
        }

        // Tablet
        const tabletProducts = [
            { name: "iPad Pro 12.9", description: "Tablet cao cấp với M2 chip", price: 25990000, stock: 40 },
            { name: "iPad Air", description: "Tablet tầm trung cho mọi nhu cầu", price: 14990000, stock: 60 },
            { name: "Samsung Galaxy Tab S9", description: "Tablet Android cao cấp", price: 19990000, stock: 35 }
        ]

        for (const data of tabletProducts) {
            const product = new Product()
            product.name = data.name
            product.description = data.description
            product.price = data.price
            product.stock = data.stock
            product.isActive = true
            product.category = categories[2] // Tablet
            product.imageUrl = `https://placeholder.com/product/${products.length + 1}.jpg`
            products.push(product)
        }

        // Phụ kiện
        const accessoryProducts = [
            { name: "AirPods Pro 2", description: "Tai nghe true wireless cao cấp", price: 5990000, stock: 100 },
            { name: "Apple Pencil 2", description: "Bút cảm ứng cho iPad", price: 2990000, stock: 80 },
            { name: "Magic Keyboard", description: "Bàn phím cho iPad Pro", price: 7990000, stock: 50 },
            { name: "Anker PowerBank 20000mAh", description: "Sạc dự phòng dung lượng lớn", price: 890000, stock: 200 }
        ]

        for (const data of accessoryProducts) {
            const product = new Product()
            product.name = data.name
            product.description = data.description
            product.price = data.price
            product.stock = data.stock
            product.isActive = true
            product.category = categories[3] // Phụ kiện
            product.imageUrl = `https://placeholder.com/product/${products.length + 1}.jpg`
            products.push(product)
        }

        // Smart Watch
        const watchProducts = [
            { name: "Apple Watch Series 9", description: "Smartwatch cao cấp của Apple", price: 9990000, stock: 70 },
            { name: "Samsung Galaxy Watch 6", description: "Smartwatch Android tốt nhất", price: 6990000, stock: 60 },
            { name: "Xiaomi Watch S1", description: "Smartwatch giá rẻ nhiều tính năng", price: 3490000, stock: 90 }
        ]

        for (const data of watchProducts) {
            const product = new Product()
            product.name = data.name
            product.description = data.description
            product.price = data.price
            product.stock = data.stock
            product.isActive = true
            product.category = categories[4] // Smart Watch
            product.imageUrl = `https://placeholder.com/product/${products.length + 1}.jpg`
            products.push(product)
        }

        await AppDataSource.manager.save(products)
        console.log(`✓ Đã tạo ${products.length} products\n`)

        // ========== 5. TẠO ORDERS VÀ ORDER ITEMS ==========
        console.log("🛒 Tạo Orders và Order Items...")

        const orders: Order[] = []
        const orderItems: OrderItem[] = []

        // Order 1: User 0 mua 2 sản phẩm
        const order1 = new Order()
        order1.user = users[0]
        order1.status = OrderStatus.DELIVERED
        order1.shippingAddress = "123 Đường ABC, Hà Nội"
        order1.notes = "Giao hàng giờ hành chính"
        order1.totalAmount = 0
        orders.push(order1)

        await AppDataSource.manager.save(order1)

        const order1Item1 = new OrderItem()
        order1Item1.orderId = order1.id
        order1Item1.productId = products[0].id // iPhone 15 Pro Max
        order1Item1.order = order1
        order1Item1.product = products[0]
        order1Item1.quantity = 1
        order1Item1.price = products[0].price
        order1Item1.subtotal = products[0].price * 1
        orderItems.push(order1Item1)

        const order1Item2 = new OrderItem()
        order1Item2.orderId = order1.id
        order1Item2.productId = products[13].id // AirPods Pro 2
        order1Item2.order = order1
        order1Item2.product = products[13]
        order1Item2.quantity = 2
        order1Item2.price = products[13].price
        order1Item2.subtotal = products[13].price * 2
        orderItems.push(order1Item2)

        order1.totalAmount = order1Item1.subtotal + order1Item2.subtotal

        // Order 2: User 1 mua laptop
        const order2 = new Order()
        order2.user = users[1]
        order2.status = OrderStatus.SHIPPED
        order2.shippingAddress = "456 Đường XYZ, TP.HCM"
        order2.totalAmount = 0
        orders.push(order2)

        await AppDataSource.manager.save(order2)

        const order2Item1 = new OrderItem()
        order2Item1.orderId = order2.id
        order2Item1.productId = products[5].id // MacBook Pro
        order2Item1.order = order2
        order2Item1.product = products[5]
        order2Item1.quantity = 1
        order2Item1.price = products[5].price
        order2Item1.subtotal = products[5].price * 1
        orderItems.push(order2Item1)

        order2.totalAmount = order2Item1.subtotal

        // Order 3: User 2 mua nhiều phụ kiện
        const order3 = new Order()
        order3.user = users[2]
        order3.status = OrderStatus.PROCESSING
        order3.shippingAddress = "789 Đường DEF, Đà Nẵng"
        order3.totalAmount = 0
        orders.push(order3)

        await AppDataSource.manager.save(order3)

        const order3Item1 = new OrderItem()
        order3Item1.orderId = order3.id
        order3Item1.productId = products[14].id // Apple Pencil
        order3Item1.order = order3
        order3Item1.product = products[14]
        order3Item1.quantity = 1
        order3Item1.price = products[14].price
        order3Item1.subtotal = products[14].price * 1
        orderItems.push(order3Item1)

        const order3Item2 = new OrderItem()
        order3Item2.orderId = order3.id
        order3Item2.productId = products[15].id // Magic Keyboard
        order3Item2.order = order3
        order3Item2.product = products[15]
        order3Item2.quantity = 1
        order3Item2.price = products[15].price
        order3Item2.subtotal = products[15].price * 1
        orderItems.push(order3Item2)

        const order3Item3 = new OrderItem()
        order3Item3.orderId = order3.id
        order3Item3.productId = products[16].id // PowerBank
        order3Item3.order = order3
        order3Item3.product = products[16]
        order3Item3.quantity = 3
        order3Item3.price = products[16].price
        order3Item3.subtotal = products[16].price * 3
        orderItems.push(order3Item3)

        order3.totalAmount = order3Item1.subtotal + order3Item2.subtotal + order3Item3.subtotal

        // Order 4: User 3 mua tablet và watch
        const order4 = new Order()
        order4.user = users[3]
        order4.status = OrderStatus.PENDING
        order4.shippingAddress = "321 Đường GHI, Hà Nội"
        order4.totalAmount = 0
        orders.push(order4)

        await AppDataSource.manager.save(order4)

        const order4Item1 = new OrderItem()
        order4Item1.orderId = order4.id
        order4Item1.productId = products[10].id // iPad Pro
        order4Item1.order = order4
        order4Item1.product = products[10]
        order4Item1.quantity = 1
        order4Item1.price = products[10].price
        order4Item1.subtotal = products[10].price * 1
        orderItems.push(order4Item1)

        const order4Item2 = new OrderItem()
        order4Item2.orderId = order4.id
        order4Item2.productId = products[17].id // Apple Watch
        order4Item2.order = order4
        order4Item2.product = products[17]
        order4Item2.quantity = 2
        order4Item2.price = products[17].price
        order4Item2.subtotal = products[17].price * 2
        orderItems.push(order4Item2)

        order4.totalAmount = order4Item1.subtotal + order4Item2.subtotal

        // Order 5: User 4 mua nhiều điện thoại
        const order5 = new Order()
        order5.user = users[4]
        order5.status = OrderStatus.DELIVERED
        order5.shippingAddress = "999 Đường JKL, TP.HCM"
        order5.notes = "Khách VIP, ưu tiên giao hàng"
        order5.totalAmount = 0
        orders.push(order5)

        await AppDataSource.manager.save(order5)

        const order5Item1 = new OrderItem()
        order5Item1.orderId = order5.id
        order5Item1.productId = products[2].id // Samsung S24 Ultra
        order5Item1.order = order5
        order5Item1.product = products[2]
        order5Item1.quantity = 2
        order5Item1.price = products[2].price
        order5Item1.subtotal = products[2].price * 2
        orderItems.push(order5Item1)

        const order5Item2 = new OrderItem()
        order5Item2.orderId = order5.id
        order5Item2.productId = products[4].id // Xiaomi 14 Pro
        order5Item2.order = order5
        order5Item2.product = products[4]
        order5Item2.quantity = 1
        order5Item2.price = products[4].price
        order5Item2.subtotal = products[4].price * 1
        orderItems.push(order5Item2)

        order5.totalAmount = order5Item1.subtotal + order5Item2.subtotal

        // Lưu order items trước
        await AppDataSource.manager.save(orderItems)

        // Sau đó cập nhật lại totalAmount cho orders
        for (const order of orders) {
            await AppDataSource.manager.save(order)
        }

        console.log(`✓ Đã tạo ${orders.length} orders với ${orderItems.length} order items\n`)

        // ========== TỔNG KẾT ==========
        console.log("✅ HOÀN THÀNH SEED DATABASE!")
        console.log("==========================================")
        console.log(`👥 Users: ${users.length}`)
        console.log(`📋 Profiles: ${profiles.length}`)
        console.log(`📂 Categories: ${categories.length}`)
        console.log(`📦 Products: ${products.length}`)
        console.log(`🛒 Orders: ${orders.length}`)
        console.log(`📝 Order Items: ${orderItems.length}`)
        console.log("==========================================\n")

    } catch (error) {
        console.error("❌ Lỗi khi seed database:", error)
        throw error
    }
}

// Chạy nếu file được gọi trực tiếp
if (require.main === module) {
    AppDataSource.initialize()
        .then(async () => {
            await seedDatabase()
            await AppDataSource.destroy()
            console.log("🔌 Đã đóng kết nối database")
        })
        .catch(error => console.log(error))
}
