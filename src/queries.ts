import { AppDataSource } from "./data-source"
import { User } from "./entity/User"
import { Product } from "./entity/Product"
import { Order, OrderStatus } from "./entity/Order"
import { Category } from "./entity/Category"

// Các ví dụ query phức tạp với TypeORM QueryBuilder
export class QueryExamples {

    // ========== SELECT QUERIES ==========

    // 1. Query cơ bản với điều kiện
    static async findActiveUsers() {
        return await AppDataSource
            .getRepository(User)
            .createQueryBuilder("user")
            .where("user.isActive = :active", { active: true })
            .andWhere("user.age >= :age", { age: 18 })
            .getMany()
    }

    // 2. Query với LIKE
    static async searchProductsByName(searchTerm: string) {
        return await AppDataSource
            .getRepository(Product)
            .createQueryBuilder("product")
            .where("product.name LIKE :name", { name: `%${searchTerm}%` })
            .orWhere("product.description LIKE :desc", { desc: `%${searchTerm}%` })
            .getMany()
    }

    // 3. Query với JOIN và SELECT cụ thể
    static async getProductsWithCategory() {
        return await AppDataSource
            .getRepository(Product)
            .createQueryBuilder("product")
            .leftJoinAndSelect("product.category", "category")
            .select([
                "product.id",
                "product.name",
                "product.price",
                "category.name"
            ])
            .where("product.isActive = :active", { active: true })
            .orderBy("product.price", "DESC")
            .getMany()
    }

    // 4. Query với nhiều JOIN
    static async getUserOrdersWithDetails(userId: number) {
        return await AppDataSource
            .getRepository(User)
            .createQueryBuilder("user")
            .leftJoinAndSelect("user.orders", "order")
            .leftJoinAndSelect("order.items", "orderItem")
            .leftJoinAndSelect("orderItem.product", "product")
            .where("user.id = :userId", { userId })
            .orderBy("order.createdAt", "DESC")
            .getOne()
    }

    // 5. Query với LIMIT và OFFSET (Phân trang)
    static async getProductsPaginated(page: number = 1, limit: number = 10) {
        const skip = (page - 1) * limit

        const [products, total] = await AppDataSource
            .getRepository(Product)
            .createQueryBuilder("product")
            .leftJoinAndSelect("product.category", "category")
            .skip(skip)
            .take(limit)
            .getManyAndCount()

        return {
            data: products,
            total,
            page,
            totalPages: Math.ceil(total / limit)
        }
    }

    // ========== AGGREGATE QUERIES ==========

    // 6. COUNT, SUM, AVG
    static async getOrderStatistics() {
        return await AppDataSource
            .getRepository(Order)
            .createQueryBuilder("order")
            .select("COUNT(order.id)", "totalOrders")
            .addSelect("SUM(order.totalAmount)", "totalRevenue")
            .addSelect("AVG(order.totalAmount)", "averageOrderValue")
            .addSelect("order.status", "status")
            .groupBy("order.status")
            .getRawMany()
    }

    // 7. Query phức tạp với subquery
    static async getTopSpendingUsers(limit: number = 5) {
        return await AppDataSource
            .getRepository(User)
            .createQueryBuilder("user")
            .leftJoin("user.orders", "order")
            .select("user.id", "userId")
            .addSelect("user.firstName", "firstName")
            .addSelect("user.lastName", "lastName")
            .addSelect("user.email", "email")
            .addSelect("SUM(order.totalAmount)", "totalSpent")
            .addSelect("COUNT(order.id)", "orderCount")
            .groupBy("user.id")
            .orderBy("totalSpent", "DESC")
            .limit(limit)
            .getRawMany()
    }

    // 8. Query với HAVING
    static async getCategoriesWithManyProducts(minProducts: number = 5) {
        return await AppDataSource
            .getRepository(Category)
            .createQueryBuilder("category")
            .leftJoin("category.products", "product")
            .select("category.id", "categoryId")
            .addSelect("category.name", "categoryName")
            .addSelect("COUNT(product.id)", "productCount")
            .groupBy("category.id")
            .having("COUNT(product.id) >= :min", { min: minProducts })
            .getRawMany()
    }

    // ========== UPDATE QUERIES ==========

    // 9. Update nhiều records
    static async updateProductPrices(categoryId: number, percentIncrease: number) {
        return await AppDataSource
            .createQueryBuilder()
            .update(Product)
            .set({
                price: () => `price * ${1 + percentIncrease / 100}`
            })
            .where("categoryId = :categoryId", { categoryId })
            .execute()
    }

    // 10. Update với điều kiện phức tạp
    static async deactivateOldOrders(daysOld: number = 30) {
        const cutoffDate = new Date()
        cutoffDate.setDate(cutoffDate.getDate() - daysOld)

        return await AppDataSource
            .createQueryBuilder()
            .update(Order)
            .set({ status: OrderStatus.CANCELLED })
            .where("status = :status", { status: OrderStatus.PENDING })
            .andWhere("createdAt < :date", { date: cutoffDate })
            .execute()
    }

    // ========== DELETE QUERIES ==========

    // 11. Soft delete
    static async deleteInactiveProducts() {
        return await AppDataSource
            .createQueryBuilder()
            .delete()
            .from(Product)
            .where("isActive = :active", { active: false })
            .andWhere("stock = :stock", { stock: 0 })
            .execute()
    }

    // ========== ADVANCED QUERIES ==========

    // 12. Query với CASE WHEN
    static async classifyProductsByPrice() {
        return await AppDataSource
            .getRepository(Product)
            .createQueryBuilder("product")
            .select("product.id", "id")
            .addSelect("product.name", "name")
            .addSelect("product.price", "price")
            .addSelect(`
                CASE
                    WHEN product.price < 1000000 THEN 'Giá rẻ'
                    WHEN product.price < 10000000 THEN 'Tầm trung'
                    ELSE 'Cao cấp'
                END
            `, "priceRange")
            .getRawMany()
    }

    // 13. Query với DATE functions
    static async getOrdersByMonth(year: number) {
        return await AppDataSource
            .getRepository(Order)
            .createQueryBuilder("order")
            .select("MONTH(order.createdAt)", "month")
            .addSelect("COUNT(order.id)", "orderCount")
            .addSelect("SUM(order.totalAmount)", "revenue")
            .where("YEAR(order.createdAt) = :year", { year })
            .groupBy("MONTH(order.createdAt)")
            .orderBy("month", "ASC")
            .getRawMany()
    }

    // 14. IN query
    static async getProductsByIds(ids: number[]) {
        return await AppDataSource
            .getRepository(Product)
            .createQueryBuilder("product")
            .where("product.id IN (:...ids)", { ids })
            .getMany()
    }

    // 15. EXISTS query
    static async getUsersWithOrders() {
        return await AppDataSource
            .getRepository(User)
            .createQueryBuilder("user")
            .where(qb => {
                const subQuery = qb
                    .subQuery()
                    .select("order.userId")
                    .from(Order, "order")
                    .where("order.userId = user.id")
                    .getQuery()
                return "EXISTS " + subQuery
            })
            .getMany()
    }

    // 16. Raw SQL query
    static async runRawQuery() {
        const result = await AppDataSource.query(`
            SELECT
                u.id,
                u.firstName,
                u.lastName,
                COUNT(DISTINCT o.id) as orderCount,
                COALESCE(SUM(o.totalAmount), 0) as totalSpent
            FROM user u
            LEFT JOIN \`order\` o ON o.userId = u.id
            GROUP BY u.id
            ORDER BY totalSpent DESC
            LIMIT 10
        `)
        return result
    }

    // 17. Transaction example
    static async createOrderTransaction(userId: number, items: Array<{productId: number, quantity: number}>) {
        const queryRunner = AppDataSource.createQueryRunner()
        await queryRunner.connect()
        await queryRunner.startTransaction()

        try {
            // Tạo order
            const order = await queryRunner.manager.save(Order, {
                userId,
                status: OrderStatus.PENDING,
                totalAmount: 0
            })

            let total = 0

            // Tạo order items và cập nhật stock
            for (const item of items) {
                const product = await queryRunner.manager.findOne(Product, {
                    where: { id: item.productId }
                })

                if (!product || product.stock < item.quantity) {
                    throw new Error(`Không đủ hàng cho sản phẩm ${item.productId}`)
                }

                // Giảm stock
                await queryRunner.manager.update(Product, item.productId, {
                    stock: product.stock - item.quantity
                })

                // Tạo order item
                const subtotal = product.price * item.quantity
                total += subtotal

                // Note: OrderItem cần được xử lý đặc biệt do composite key
            }

            // Cập nhật total amount
            await queryRunner.manager.update(Order, order.id, {
                totalAmount: total
            })

            await queryRunner.commitTransaction()
            return order
        } catch (error) {
            await queryRunner.rollbackTransaction()
            throw error
        } finally {
            await queryRunner.release()
        }
    }
}

// Demo chạy các queries
export async function runQueryExamples() {
    console.log("\n========== CHẠY CÁC VÍ DỤ QUERY ==========\n")

    // 1. Tìm users active
    console.log("1. Active Users:")
    const activeUsers = await QueryExamples.findActiveUsers()
    console.log(`   Tìm thấy ${activeUsers.length} users`)

    // 2. Tìm kiếm sản phẩm
    console.log("\n2. Tìm sản phẩm chứa 'Phone':")
    const products = await QueryExamples.searchProductsByName("Phone")
    products.forEach(p => console.log(`   - ${p.name}`))

    // 3. Thống kê đơn hàng
    console.log("\n3. Thống kê đơn hàng:")
    const stats = await QueryExamples.getOrderStatistics()
    stats.forEach(s => {
        console.log(`   Status: ${s.status}`)
        console.log(`   - Tổng đơn: ${s.totalOrders}`)
        console.log(`   - Doanh thu: ${s.totalRevenue?.toLocaleString()}đ`)
        console.log(`   - Trung bình: ${s.averageOrderValue?.toLocaleString()}đ`)
    })

    // 4. Top users
    console.log("\n4. Top 5 khách hàng chi tiêu nhiều nhất:")
    const topUsers = await QueryExamples.getTopSpendingUsers(5)
    topUsers.forEach((u, i) => {
        console.log(`   ${i + 1}. ${u.firstName} ${u.lastName} - ${u.totalSpent?.toLocaleString()}đ (${u.orderCount} đơn)`)
    })

    // 5. Phân trang
    console.log("\n5. Sản phẩm - Trang 1:")
    const page = await QueryExamples.getProductsPaginated(1, 5)
    console.log(`   Tổng: ${page.total} sản phẩm, ${page.totalPages} trang`)
    page.data.forEach(p => console.log(`   - ${p.name}: ${p.price.toLocaleString()}đ`))

    console.log("\n========== HOÀN THÀNH ==========\n")
}

// Chạy nếu file được gọi trực tiếp
if (require.main === module) {
    AppDataSource.initialize()
        .then(async () => {
            await runQueryExamples()
            await AppDataSource.destroy()
        })
        .catch(error => console.log(error))
}
