# 📚 Hướng Dẫn TypeORM Chi Tiết

## Mục lục
1. [Giới thiệu](#giới-thiệu)
2. [Cấu trúc dự án](#cấu-trúc-dự-án)
3. [Các Entity và Decorators](#các-entity-và-decorators)
4. [Relationships](#relationships)
5. [CRUD Operations](#crud-operations)
6. [Query Builder](#query-builder)
7. [Migrations](#migrations)
8. [Best Practices](#best-practices)

---

## Giới thiệu

TypeORM là một ORM (Object-Relational Mapping) cho TypeScript và JavaScript. Nó giúp bạn làm việc với database một cách object-oriented thay vì viết raw SQL.

### Cài đặt

```bash
npm install typeorm reflect-metadata mysql
npm install -D @types/node typescript ts-node
```

---

## Cấu trúc dự án

```
typeorm-guide/
├── src/
│   ├── entity/           # Các entity models
│   │   ├── User.ts
│   │   ├── Profile.ts
│   │   ├── Category.ts
│   │   ├── Product.ts
│   │   ├── Order.ts
│   │   └── OrderItem.ts
│   ├── data-source.ts    # Cấu hình database connection
│   ├── index.ts          # Entry point
│   ├── test-examples.ts  # Các ví dụ CRUD
│   └── queries.ts        # Các ví dụ query phức tạp
├── tsconfig.json
└── package.json
```

---

## Các Entity và Decorators

### 1. Decorators cơ bản

#### `@Entity()`
Đánh dấu một class là entity (tương ứng với 1 table trong DB)

```typescript
@Entity()
export class User {
    // ...
}
```

#### `@PrimaryGeneratedColumn()`
Tạo primary key tự động tăng

```typescript
@PrimaryGeneratedColumn()
id: number
```

#### `@Column()`
Định nghĩa một column

```typescript
// Column đơn giản
@Column()
firstName: string

// Column với options
@Column({ length: 200, nullable: true, unique: true })
email: string

// Column với default value
@Column({ default: true })
isActive: boolean

// Column với kiểu dữ liệu cụ thể
@Column("text")
description: string

@Column("decimal", { precision: 10, scale: 2 })
price: number

@Column({ type: "date" })
dateOfBirth: Date
```

#### `@CreateDateColumn()` và `@UpdateDateColumn()`
Tự động set timestamp khi tạo/cập nhật

```typescript
@CreateDateColumn()
createdAt: Date

@UpdateDateColumn()
updatedAt: Date
```

### 2. Enums

```typescript
export enum OrderStatus {
    PENDING = "pending",
    PROCESSING = "processing",
    SHIPPED = "shipped",
    DELIVERED = "delivered",
    CANCELLED = "cancelled"
}

@Column({
    type: "enum",
    enum: OrderStatus,
    default: OrderStatus.PENDING
})
status: OrderStatus
```

---

## Relationships

### 1. One-to-One (1-1)

**Ví dụ:** Mỗi User có 1 Profile

```typescript
// User.ts
@OneToOne(() => Profile, profile => profile.user, {
    cascade: true
})
profile: Profile

// Profile.ts
@OneToOne(() => User, user => user.profile)
@JoinColumn()  // Đặt ở phía có foreign key
user: User
```

**Cascade:** Khi save/delete User, Profile cũng được save/delete

### 2. One-to-Many / Many-to-One (1-N)

**Ví dụ:** Một Category có nhiều Products

```typescript
// Category.ts
@OneToMany(() => Product, product => product.category, {
    cascade: true
})
products: Product[]

// Product.ts
@ManyToOne(() => Category, category => category.products, {
    nullable: true,
    onDelete: "SET NULL"
})
category: Category
```

**onDelete:**
- `CASCADE`: Xóa category → xóa tất cả products
- `SET NULL`: Xóa category → set categoryId = null
- `RESTRICT`: Không cho xóa nếu còn products

### 3. Many-to-Many (N-N) với Join Table

**Ví dụ:** Order và Product (qua OrderItem)

```typescript
// OrderItem.ts - Junction table với composite key
@Entity()
export class OrderItem {
    @PrimaryColumn()
    orderId: number

    @PrimaryColumn()
    productId: number

    @ManyToOne(() => Order, order => order.items)
    order: Order

    @ManyToOne(() => Product)
    product: Product

    @Column()
    quantity: number
}
```

---

## CRUD Operations

### 1. CREATE - Tạo mới

#### Cách 1: Dùng `save()`

```typescript
const user = new User()
user.firstName = "Huy"
user.lastName = "Kieu"
user.age = 23
user.email = "huy@example.com"

await AppDataSource.manager.save(user)
console.log("User ID:", user.id)
```

#### Cách 2: Dùng Repository

```typescript
const userRepository = AppDataSource.getRepository(User)
const user = userRepository.create({
    firstName: "Huy",
    lastName: "Kieu",
    age: 23,
    email: "huy@example.com"
})
await userRepository.save(user)
```

#### Tạo với Relationships

```typescript
// One-to-One
const user = new User()
user.firstName = "Huy"
user.email = "huy@example.com"

const profile = new Profile()
profile.bio = "Developer"
profile.user = user

await AppDataSource.manager.save(profile) // Cascade sẽ save cả user

// One-to-Many
const category = new Category()
category.name = "Electronics"

const product = new Product()
product.name = "iPhone"
product.category = category

await AppDataSource.manager.save(category)
await AppDataSource.manager.save(product)
```

### 2. READ - Đọc dữ liệu

#### Tìm tất cả

```typescript
const users = await AppDataSource.manager.find(User)
```

#### Tìm theo ID

```typescript
const user = await AppDataSource.manager.findOne(User, {
    where: { id: 1 }
})
```

#### Tìm với điều kiện

```typescript
const users = await AppDataSource.manager.find(User, {
    where: {
        age: 25,
        isActive: true
    }
})
```

#### Tìm với Relations

```typescript
const user = await AppDataSource.manager.findOne(User, {
    where: { id: 1 },
    relations: ["profile", "orders"]
})

console.log(user.profile.bio)
console.log(user.orders.length)
```

#### Nested Relations

```typescript
const user = await AppDataSource.manager.findOne(User, {
    where: { id: 1 },
    relations: ["orders", "orders.items", "orders.items.product"]
})

// Truy cập: user.orders[0].items[0].product.name
```

### 3. UPDATE - Cập nhật

#### Cách 1: Load → Modify → Save

```typescript
const user = await AppDataSource.manager.findOne(User, {
    where: { id: 1 }
})
user.age = 26
await AppDataSource.manager.save(user)
```

#### Cách 2: Update trực tiếp

```typescript
await AppDataSource.manager.update(User, { id: 1 }, { age: 26 })
```

#### Cách 3: QueryBuilder

```typescript
await AppDataSource
    .createQueryBuilder()
    .update(User)
    .set({ age: 26 })
    .where("id = :id", { id: 1 })
    .execute()
```

### 4. DELETE - Xóa

#### Xóa theo ID

```typescript
await AppDataSource.manager.delete(User, 1)
```

#### Xóa theo điều kiện

```typescript
await AppDataSource.manager.delete(User, {
    isActive: false
})
```

#### Xóa với QueryBuilder

```typescript
await AppDataSource
    .createQueryBuilder()
    .delete()
    .from(User)
    .where("age < :age", { age: 18 })
    .execute()
```

---

## Query Builder

Query Builder giúp tạo các query phức tạp một cách type-safe.

### 1. SELECT cơ bản

```typescript
const users = await AppDataSource
    .getRepository(User)
    .createQueryBuilder("user")
    .where("user.age > :age", { age: 18 })
    .andWhere("user.isActive = :active", { active: true })
    .getMany()
```

### 2. SELECT với JOIN

```typescript
const products = await AppDataSource
    .getRepository(Product)
    .createQueryBuilder("product")
    .leftJoinAndSelect("product.category", "category")
    .where("product.price > :price", { price: 1000000 })
    .getMany()
```

### 3. SELECT cụ thể các columns

```typescript
const products = await AppDataSource
    .getRepository(Product)
    .createQueryBuilder("product")
    .select(["product.id", "product.name", "product.price"])
    .getMany()
```

### 4. ORDER BY và LIMIT

```typescript
const products = await AppDataSource
    .getRepository(Product)
    .createQueryBuilder("product")
    .orderBy("product.price", "DESC")
    .take(10)  // LIMIT 10
    .skip(0)   // OFFSET 0
    .getMany()
```

### 5. Aggregate Functions

```typescript
// COUNT
const count = await AppDataSource
    .getRepository(User)
    .createQueryBuilder("user")
    .where("user.isActive = :active", { active: true })
    .getCount()

// SUM, AVG, etc.
const result = await AppDataSource
    .getRepository(Order)
    .createQueryBuilder("order")
    .select("SUM(order.totalAmount)", "total")
    .addSelect("AVG(order.totalAmount)", "average")
    .addSelect("COUNT(order.id)", "count")
    .getRawOne()

console.log(result.total, result.average, result.count)
```

### 6. GROUP BY và HAVING

```typescript
const stats = await AppDataSource
    .getRepository(Order)
    .createQueryBuilder("order")
    .select("order.status", "status")
    .addSelect("COUNT(order.id)", "count")
    .addSelect("SUM(order.totalAmount)", "total")
    .groupBy("order.status")
    .having("COUNT(order.id) > :min", { min: 5 })
    .getRawMany()
```

### 7. Subqueries

```typescript
// Tìm users có ít nhất 1 order
const users = await AppDataSource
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
```

### 8. IN query

```typescript
const products = await AppDataSource
    .getRepository(Product)
    .createQueryBuilder("product")
    .where("product.id IN (:...ids)", { ids: [1, 2, 3, 4, 5] })
    .getMany()
```

### 9. LIKE search

```typescript
const products = await AppDataSource
    .getRepository(Product)
    .createQueryBuilder("product")
    .where("product.name LIKE :name", { name: "%iPhone%" })
    .getMany()
```

### 10. Raw SQL

```typescript
const result = await AppDataSource.query(`
    SELECT u.*, COUNT(o.id) as orderCount
    FROM user u
    LEFT JOIN \`order\` o ON o.userId = u.id
    GROUP BY u.id
`)
```

---

## Migrations

### 1. Tạo Migration

```bash
npm run typeorm migration:create src/migration/CreateUserTable
```

### 2. Generate Migration (tự động từ entities)

```bash
npm run typeorm migration:generate src/migration/UpdateSchema
```

### 3. Chạy Migration

```bash
npm run typeorm migration:run
```

### 4. Revert Migration

```bash
npm run typeorm migration:revert
```

### Ví dụ Migration file

```typescript
import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class CreateUserTable1234567890 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: "user",
                columns: [
                    {
                        name: "id",
                        type: "int",
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: "increment"
                    },
                    {
                        name: "email",
                        type: "varchar",
                        isUnique: true
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("user")
    }
}
```

---

## Transactions

Dùng khi cần đảm bảo nhiều operations thành công/thất bại cùng lúc.

```typescript
const queryRunner = AppDataSource.createQueryRunner()
await queryRunner.connect()
await queryRunner.startTransaction()

try {
    // Các operations
    const user = await queryRunner.manager.save(User, userData)
    const profile = await queryRunner.manager.save(Profile, profileData)

    // Commit nếu thành công
    await queryRunner.commitTransaction()
} catch (error) {
    // Rollback nếu có lỗi
    await queryRunner.rollbackTransaction()
    throw error
} finally {
    // Release connection
    await queryRunner.release()
}
```

---

## Best Practices

### 1. Luôn dùng TypeScript
- Tận dụng type safety
- Dễ refactor và maintain

### 2. Tắt `synchronize` trong production
```typescript
// data-source.ts
synchronize: process.env.NODE_ENV !== 'production'
```

### 3. Sử dụng Migrations cho production
- Không để TypeORM tự động sync schema
- Tạo migrations để track changes

### 4. Index cho performance
```typescript
@Entity()
@Index(["email", "isActive"])
export class User {
    @Column()
    @Index()
    email: string
}
```

### 5. Lazy Loading vs Eager Loading
```typescript
// Eager loading - luôn load relation
@OneToMany(() => Order, order => order.user, {
    eager: true
})
orders: Order[]

// Lazy loading - chỉ load khi cần
@OneToMany(() => Order, order => order.user)
orders: Promise<Order[]>
```

### 6. Connection Pooling
```typescript
export const AppDataSource = new DataSource({
    // ...
    extra: {
        connectionLimit: 10
    }
})
```

### 7. Logging
```typescript
export const AppDataSource = new DataSource({
    // ...
    logging: ["query", "error"],
    logger: "advanced-console"
})
```

---

## Chạy các ví dụ

### 1. Seed database (Tạo dữ liệu mẫu)
```bash
npm run seed
```

Sẽ tạo:
- 5 Users với Profiles
- 5 Categories (Điện thoại, Laptop, Tablet, Phụ kiện, Smart Watch)
- 20 Products (giá từ 890k đến 60 triệu)
- 5 Orders với 11 OrderItems

### 2. Chạy ví dụ CRUD cơ bản
```bash
npm run start
```

### 3. Chạy ví dụ CRUD đầy đủ
```bash
npm run test
```

### 4. Chạy ví dụ queries phức tạp
```bash
npm run queries
```

---

## Tài liệu tham khảo

- [TypeORM Official Docs](https://typeorm.io/)
- [TypeORM GitHub](https://github.com/typeorm/typeorm)
- [TypeScript Decorators](https://www.typescriptlang.org/docs/handbook/decorators.html)

---

## Các Entity trong dự án này

1. **User** - Người dùng (có email, profile, orders)
2. **Profile** - Hồ sơ người dùng (One-to-One với User)
3. **Category** - Danh mục sản phẩm (One-to-Many với Product)
4. **Product** - Sản phẩm (thuộc Category, có trong OrderItem)
5. **Order** - Đơn hàng (thuộc User, có nhiều OrderItem)
6. **OrderItem** - Chi tiết đơn hàng (Composite key: orderId + productId)

Chúc bạn học tốt! 🚀
