# Node.js MVC CRUD Application - Supplier & Product Management

## 📋 Mô tả dự án

Ứng dụng quản lý nhà cung cấp và sản phẩm được xây dựng theo mô hình MVC (Model-View-Controller) sử dụng Node.js, MongoDB và Mongoose. Ứng dụng cung cấp đầy đủ các chức năng CRUD (Create, Read, Update, Delete) cho hai đối tượng chính: Nhà cung cấp và Sản phẩm.

## 🏗️ Kiến trúc hệ thống

### Mô hình quan hệ
- **Supplier (Nhà cung cấp)**: name, address, phone
- **Product (Sản phẩm)**: name, price, quantity, supplierId (tham chiếu đến Supplier)

### Cấu trúc thư mục
```
project/
├── app.js                 # Entry point của ứng dụng
├── package.json           # Dependencies và scripts
├── .env                   # Cấu hình môi trường
├── .gitignore            # Git ignore file
├── seed.js               # Dữ liệu mẫu để test
├── config/
│   └── db.js             # Cấu hình kết nối MongoDB
├── models/
│   ├── Supplier.js       # Model nhà cung cấp
│   └── Product.js        # Model sản phẩm
├── controllers/
│   ├── supplierController.js  # Logic xử lý nhà cung cấp
│   └── productController.js   # Logic xử lý sản phẩm
├── routes/
│   ├── index.js          # Routes trang chủ
│   ├── suppliers.js      # Routes nhà cung cấp
│   └── products.js       # Routes sản phẩm
├── views/
│   ├── partials/
│   │   ├── header.ejs    # Header template
│   │   └── footer.ejs    # Footer template
│   ├── layouts/
│   │   └── main.ejs      # Main layout
│   ├── index.ejs         # Trang chủ
│   ├── error.ejs         # Trang lỗi
│   ├── suppliers/
│   │   ├── index.ejs     # Danh sách nhà cung cấp
│   │   ├── new.ejs       # Thêm nhà cung cấp
│   │   └── edit.ejs      # Sửa nhà cung cấp
│   └── products/
│       ├── index.ejs     # Danh sách sản phẩm
│       ├── new.ejs       # Thêm sản phẩm
│       └── edit.ejs      # Sửa sản phẩm
├── public/
│   ├── css/
│   │   └── style.css     # Custom CSS
│   └── js/
│       └── script.js     # Custom JavaScript
└── swagger/
    └── swagger.js        # Cấu hình Swagger API documentation
```

## 🚀 Cài đặt và chạy ứng dụng

### Yêu cầu hệ thống
- Node.js (v14 trở lên)
- MongoDB (local hoặc MongoDB Atlas)
- npm hoặc yarn

### Hướng dẫn cài đặt

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Cài đặt dependencies**
   ```bash
   npm install
   ```

3. **Cấu hình môi trường**
   
   Tạo file `.env` trong thư mục gốc với nội dung:
   ```env
   MONGO_URI=mongodb://localhost:27017/store_db
   PORT=3000
   NODE_ENV=development
   ```

4. **Khởi động MongoDB**
   - Nếu sử dụng MongoDB local: Đảm bảo MongoDB service đang chạy
   - Nếu sử dụng MongoDB Atlas: Cập nhật MONGO_URI trong file .env

5. **Chạy ứng dụng**
   ```bash
   npm start
   ```

6. **Tạo dữ liệu mẫu (tùy chọn)**
   ```bash
   node seed.js
   ```

7. **Truy cập ứng dụng**
   
   Mở trình duyệt và truy cập: http://localhost:3000

## 📚 API Documentation

API documentation được cung cấp thông qua Swagger UI tại: http://localhost:3000/api-docs

### Main Endpoints

#### Suppliers (Nhà cung cấp)
- `GET /suppliers` - Lấy danh sách tất cả nhà cung cấp
- `GET /suppliers/new` - Form thêm nhà cung cấp mới
- `POST /suppliers` - Tạo nhà cung cấp mới
- `GET /suppliers/:id/edit` - Form chỉnh sửa nhà cung cấp
- `PUT /suppliers/:id` - Cập nhật nhà cung cấp
- `DELETE /suppliers/:id` - Xóa nhà cung cấp

#### Products (Sản phẩm)
- `GET /products` - Lấy danh sách tất cả sản phẩm
- `GET /products/new` - Form thêm sản phẩm mới
- `POST /products` - Tạo sản phẩm mới
- `GET /products/:id/edit` - Form chỉnh sửa sản phẩm
- `PUT /products/:id` - Cập nhật sản phẩm
- `DELETE /products/:id` - Xóa sản phẩm

## 🛠️ Công nghệ sử dụng

- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose ODM
- **Template Engine**: EJS with express-ejs-layouts
- **Frontend**: Bootstrap 5, Font Awesome
- **Documentation**: Swagger UI
- **Environment**: dotenv
- **Development**: nodemon, morgan (logging)

## 📝 Features

- ✅ CRUD operations cho Supplier và Product
- ✅ Responsive design với Bootstrap 5
- ✅ Flash messages cho user feedback
- ✅ Input validation và error handling
- ✅ RESTful API architecture
- ✅ Swagger API documentation
- ✅ Environment configuration
- ✅ Database seeding
- ✅ MVC architecture pattern

## 🧪 Testing

Để test ứng dụng:

1. Chạy seed data:
   ```bash
   node seed.js
   ```

2. Truy cập các trang:
   - Trang chủ: http://localhost:3000
   - Quản lý nhà cung cấp: http://localhost:3000/suppliers
   - Quản lý sản phẩm: http://localhost:3000/products
   - API docs: http://localhost:3000/api-docs

3. Test các chức năng CRUD trên giao diện web

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Author

- **Tên sinh viên**: [Điền tên của bạn]
- **MSSV**: [Điền MSSV của bạn]
- **Lớp**: [Điền lớp của bạn]

## 📞 Support

Nếu có vấn đề gì, hãy tạo issue trên GitHub repository này.

## Cài đặt
1. Clone repository
2. Chạy `npm install`
3. Tạo file `.env` và cấu hình các biến môi trường
4. Chạy `npm start`

## Tính năng
- CRUD cho nhà cung cấp
- CRUD cho sản phẩm
- Giao diện Bootstrap responsive
- API documentation với Swagger

## API Documentation
Truy cập `/api-docs` để xem tài liệu API.

