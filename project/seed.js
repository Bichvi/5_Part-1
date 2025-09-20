require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');
const connectDB = require('./config/db');

const seedData = async () => {
    try {
        // Connect to database
        await connectDB();
        
        // Clear existing data
        await Supplier.deleteMany({});
        await Product.deleteMany({});
        
        console.log('Cleared existing data...');

        // Create sample suppliers
        const suppliers = await Supplier.insertMany([
            {
                name: 'Công ty TNHH Thực phẩm Việt Nam',
                address: '123 Đường Nguyễn Văn Cừ, Quận 5, TP.HCM',
                phone: '0123456789'
            },
            {
                name: 'Công ty Cổ phần Điện tử ABC',
                address: '456 Đường Lê Văn Việt, Quận 9, TP.HCM',
                phone: '0987654321'
            },
            {
                name: 'Công ty TNHH May mặc XYZ',
                address: '789 Đường Cách Mạng Tháng Tám, Quận 3, TP.HCM',
                phone: '0369258147'
            }
        ]);
        
        console.log('Created suppliers:', suppliers.length);

        // Create sample products
        const products = await Product.insertMany([
            {
                name: 'Bánh mì sandwich',
                price: 25000,
                quantity: 100,
                supplierId: suppliers[0]._id
            },
            {
                name: 'Laptop Dell Inspiron 15',
                price: 15000000,
                quantity: 50,
                supplierId: suppliers[1]._id
            },
            {
                name: 'Áo sơ mi công sở',
                price: 350000,
                quantity: 200,
                supplierId: suppliers[2]._id
            },
            {
                name: 'Nước uống đóng chai',
                price: 8000,
                quantity: 500,
                supplierId: suppliers[0]._id
            },
            {
                name: 'Điện thoại Samsung Galaxy',
                price: 8500000,
                quantity: 30,
                supplierId: suppliers[1]._id
            },
            {
                name: 'Quần jean nam',
                price: 450000,
                quantity: 150,
                supplierId: suppliers[2]._id
            }
        ]);

        console.log('Created products:', products.length);
        console.log('Database seeded successfully!');
        
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

// Run the seed function
seedData();