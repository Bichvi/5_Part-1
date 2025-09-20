const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

const productController = {
  // GET /products - Hiển thị danh sách
  async index(req, res) {
    try {
      const products = await Product.find()
        .populate('supplierId', 'name')
        .sort({ createdAt: -1 });
        
      res.render('products/index', { 
        title: 'Danh sách sản phẩm',
        products 
      });
    } catch (error) {
      res.status(500).render('error', { 
        message: 'Lỗi khi tải danh sách sản phẩm',
        error: error.message 
      });
    }
  },

  // GET /products/new - Form thêm mới
  async new(req, res) {
    try {
      const suppliers = await Supplier.find().sort({ name: 1 });
      
      res.render('products/new', { 
        title: 'Thêm sản phẩm mới',
        suppliers
      });
    } catch (error) {
      res.status(500).render('error', {
        message: 'Lỗi khi tải form thêm sản phẩm',
        error: error.message
      });
    }
  },

  // POST /products - Tạo mới
  async create(req, res) {
    try {
      const { name, price, quantity, supplierId } = req.body;
      
      const product = new Product({
        name: name.trim(),
        price: parseFloat(price),
        quantity: parseInt(quantity),
        supplierId
      });
      
      await product.save();
      
      res.redirect('/products?success=Thêm sản phẩm thành công');
    } catch (error) {
      const suppliers = await Supplier.find().sort({ name: 1 });
      
      res.render('products/new', {
        title: 'Thêm sản phẩm mới',
        suppliers,
        error: error.message
      });
    }
  },

  // GET /products/:id/edit - Form sửa
  async edit(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      const suppliers = await Supplier.find().sort({ name: 1 });
      
      if (!product) {
        return res.status(404).render('error', {
          message: 'Không tìm thấy sản phẩm'
        });
      }
      
      res.render('products/edit', {
        title: 'Sửa thông tin sản phẩm',
        product,
        suppliers
      });
    } catch (error) {
      res.status(500).render('error', {
        message: 'Lỗi khi tải thông tin sản phẩm',
        error: error.message
      });
    }
  },

  // PUT /products/:id - Cập nhật
  async update(req, res) {
    try {
      const { name, price, quantity, supplierId } = req.body;
      
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        {
          name: name.trim(),
          price: parseFloat(price),
          quantity: parseInt(quantity),
          supplierId
        },
        { new: true, runValidators: true }
      );
      
      if (!product) {
        return res.status(404).render('error', {
          message: 'Không tìm thấy sản phẩm'
        });
      }
      
      res.redirect('/products?success=Cập nhật sản phẩm thành công');
    } catch (error) {
      const suppliers = await Supplier.find().sort({ name: 1 });
      const product = await Product.findById(req.params.id);
      
      res.render('products/edit', {
        title: 'Sửa thông tin sản phẩm',
        product,
        suppliers,
        error: error.message
      });
    }
  },

  // DELETE /products/:id - Xóa
  async delete(req, res) {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      
      if (!product) {
        return res.status(404).render('error', {
          message: 'Không tìm thấy sản phẩm'
        });
      }
      
      res.redirect('/products?success=Xóa sản phẩm thành công');
    } catch (error) {
      res.redirect('/products?error=' + error.message);
    }
  }
};

module.exports = productController;