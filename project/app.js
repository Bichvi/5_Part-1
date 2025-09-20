require('dotenv').config();
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const morgan = require('morgan');
const connectDB = require('./config/db');

// Swagger configuration
const { swaggerUi, specs } = require('./swagger/swagger');

const app = express();

// Connect to Database
connectDB();

// View engine setup - sử dụng EJS với partials
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(morgan('dev')); // Logger
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Global middleware để xử lý query params (success/error messages)
app.use((req, res, next) => {
  res.locals.success = req.query.success;
  res.locals.error = req.query.error;
  next();
});

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: "Supplier & Product Management API"
}));

// Routes
app.use('/', require('./routes/index'));
app.use('/suppliers', require('./routes/suppliers'));
app.use('/products', require('./routes/products'));

// Error handling middleware
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Không tìm thấy trang',
    message: 'Trang bạn tìm không tồn tại',
    error: { status: 404 }
  });
});

app.use((error, req, res, next) => {
  res.status(error.status || 500).render('error', {
    title: 'Có lỗi xảy ra',
    message: error.message || 'Lỗi server',
    error: process.env.NODE_ENV === 'development' ? error : {}
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Open http://localhost:${PORT}`);
});