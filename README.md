# 🚀 TypeORM Guide - Hướng Dẫn TypeORM

Dự án hướng dẫn sử dụng TypeORM với TypeScript và MySQL, bao gồm các ví dụ thực tế về entities, relationships, CRUD operations và queries phức tạp.

## 📋 Yêu cầu

- Node.js 16+
- MySQL Server
- npm hoặc yarn

## 🛠️ Cài đặt

```bash
# Clone hoặc tạo project
npm install

# Cấu hình database
# Chỉnh sửa src/data-source.ts với thông tin MySQL của bạn
```

## 🗂️ Cấu trúc dự án

```
typeorm-guide/
├── src/
│   ├── entity/              # Các entity models
│   │   ├── User.ts          # User entity với email, relationships
│   │   ├── Profile.ts       # One-to-One với User
│   │   ├── Category.ts      # Danh mục sản phẩm
│   │   ├── Product.ts       # Sản phẩm với price, timestamps
│   │   ├── Order.ts         # Đơn hàng với enum status
│   │   └── OrderItem.ts     # Junction table với composite key
│   ├── data-source.ts       # Cấu hình database
│   ├── index.ts             # Entry point
│   ├── seed.ts              # Seed database với dữ liệu mẫu
│   ├── test-examples.ts     # Ví dụ CRUD đầy đủ
│   └── queries.ts           # Ví dụ QueryBuilder phức tạp
├── TYPEORM_GUIDE.md         # Hướng dẫn chi tiết
├── package.json
└── tsconfig.json
```

## 🎯 Entities

### 1. User
- Thông tin người dùng
- **Relationships:** One-to-One với Profile, One-to-Many với Order

### 2. Profile
- Hồ sơ chi tiết người dùng
- **Relationships:** One-to-One với User

### 3. Category
- Danh mục sản phẩm
- **Relationships:** One-to-Many với Product

### 4. Product
- Sản phẩm (name, price, stock, etc.)
- **Relationships:** Many-to-One với Category

### 5. Order
- Đơn hàng với status (enum)
- **Relationships:** Many-to-One với User, One-to-Many với OrderItem

### 6. OrderItem
- Chi tiết đơn hàng
- **Composite Key:** orderId + productId

## 🚀 Chạy dự án

### Bước 1: Seed Database (Tạo dữ liệu mẫu)

```bash
npm run seed
```

Lệnh này sẽ tạo:
- ✅ 5 Users với Profiles đầy đủ
- ✅ 5 Categories (Điện thoại, Laptop, Tablet, Phụ kiện, Smart Watch)
- ✅ 20 Products đa dạng (giá từ 890,000đ đến 60,000,000đ)
- ✅ 5 Orders với nhiều trạng thái khác nhau
- ✅ 11 Order Items

### Bước 2: Chạy các ví dụ

```bash
# Ví dụ CRUD cơ bản
npm run start

# Ví dụ CRUD đầy đủ với 7 scenarios
npm run test

# Ví dụ queries phức tạp với QueryBuilder
npm run queries
```

## 📚 Nội dung học

### 1. Entity Decorators
- `@Entity()`, `@PrimaryGeneratedColumn()`, `@Column()`
- `@CreateDateColumn()`, `@UpdateDateColumn()`
- Column types: varchar, text, decimal, enum, date
- Column options: nullable, unique, default, length

### 2. Relationships
- **One-to-One**: User ↔ Profile
- **One-to-Many / Many-to-One**: Category ↔ Product, User ↔ Order
- **Many-to-Many**: Order ↔ Product (qua OrderItem)
- Cascade options, onDelete strategies

### 3. CRUD Operations
- Create: `save()`, `create()`
- Read: `find()`, `findOne()`, `findOneBy()`
- Update: `save()`, `update()`
- Delete: `delete()`, `remove()`

### 4. Query Builder
- Basic queries với WHERE, AND, OR
- JOIN operations (leftJoin, innerJoin)
- Aggregations (COUNT, SUM, AVG)
- GROUP BY, HAVING
- ORDER BY, LIMIT, OFFSET (pagination)
- Subqueries
- Raw SQL

### 5. Advanced Features
- Transactions
- Migrations
- Connection pooling
- Logging
- Indexes

## 📖 Xem hướng dẫn chi tiết

Đọc file [TYPEORM_GUIDE.md](TYPEORM_GUIDE.md) để xem hướng dẫn đầy đủ với code examples chi tiết.

## 🔧 Scripts có sẵn

```bash
npm run start     # Chạy index.ts - ví dụ cơ bản
npm run seed      # Seed database với dữ liệu mẫu
npm run test      # Chạy test-examples.ts - CRUD đầy đủ
npm run queries   # Chạy queries.ts - QueryBuilder examples
```

## 💡 Tips

1. **Trước khi test**, chạy `npm run seed` để có dữ liệu mẫu
2. Kiểm tra file `data-source.ts` để đảm bảo kết nối database đúng
3. Tất cả ví dụ đều có comments tiếng Việt để dễ hiểu
4. Xem log SQL trong console để hiểu queries được tạo ra

## 🎓 Learning Path

1. ✅ Đọc [TYPEORM_GUIDE.md](TYPEORM_GUIDE.md) - Phần cơ bản
2. ✅ Chạy `npm run seed` để tạo dữ liệu
3. ✅ Xem code trong `src/entity/` để hiểu entities
4. ✅ Chạy `npm run test` và đọc code trong `test-examples.ts`
5. ✅ Chạy `npm run queries` và đọc code trong `queries.ts`
6. ✅ Thử modify code và experiment với queries của riêng bạn

## 📦 Dependencies

- `typeorm` - ORM framework
- `mysql` - MySQL driver
- `reflect-metadata` - Required cho decorators
- `typescript` - TypeScript compiler
- `ts-node` - Run TypeScript directly

## 🌟 Features

- ✨ 6 entities với đầy đủ relationships
- ✨ Seed script tạo 40+ records
- ✨ 7 CRUD examples
- ✨ 17 QueryBuilder examples
- ✨ Transaction examples
- ✨ Enum support
- ✨ Composite keys
- ✨ Timestamps tự động
- ✨ Full documentation tiếng Việt

## 📝 License

MIT

---

**Happy Learning! 🚀**

Nếu gặp vấn đề, hãy kiểm tra:
1. MySQL server đã chạy chưa
2. Thông tin database trong `data-source.ts` đã đúng chưa
3. Đã chạy `npm install` chưa
