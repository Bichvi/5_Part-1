const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

const supplierController = {
  // GET /suppliers - Hiển thị danh sách
  async index(req, res) {
    try {
      const suppliers = await Supplier.find().sort({ createdAt: -1 });
      res.render('suppliers/index', { 
        title: 'Danh sách nhà cung cấp',
        suppliers 
      });
    } catch (error) {
      res.status(500).render('error', { 
        message: 'Lỗi khi tải danh sách nhà cung cấp',
        error: error.message 
      });
    }
  },

  // GET /suppliers/new - Form thêm mới
  new(req, res) {
    res.render('suppliers/new', { 
      title: 'Thêm nhà cung cấp mới'
    });
  },

  // POST /suppliers - Tạo mới
  async create(req, res) {
    try {
      const { name, address, phone } = req.body;
      
      const supplier = new Supplier({
        name: name.trim(),
        address: address.trim(),
        phone: phone.trim()
      });
      
      await supplier.save();
      
      res.redirect('/suppliers?success=Thêm nhà cung cấp thành công');
    } catch (error) {
      res.render('suppliers/new', {
        title: 'Thêm nhà cung cấp mới',
        error: error.message
      });
    }
  },

  // GET /suppliers/:id/edit - Form sửa
  async edit(req, res) {
    try {
      const supplier = await Supplier.findById(req.params.id);
      
      if (!supplier) {
        return res.status(404).render('error', {
          message: 'Không tìm thấy nhà cung cấp'
        });
      }
      
      res.render('suppliers/edit', {
        title: 'Sửa thông tin nhà cung cấp',
        supplier
      });
    } catch (error) {
      res.status(500).render('error', {
        message: 'Lỗi khi tải thông tin nhà cung cấp',
        error: error.message
      });
    }
  },

  // PUT /suppliers/:id - Cập nhật
  async update(req, res) {
    try {
      const { name, address, phone } = req.body;
      
      const supplier = await Supplier.findByIdAndUpdate(
        req.params.id,
        {
          name: name.trim(),
          address: address.trim(),
          phone: phone.trim()
        },
        { new: true, runValidators: true }
      );
      
      if (!supplier) {
        return res.status(404).render('error', {
          message: 'Không tìm thấy nhà cung cấp'
        });
      }
      
      res.redirect('/suppliers?success=Cập nhật nhà cung cấp thành công');
    } catch (error) {
      const supplier = await Supplier.findById(req.params.id);
      res.render('suppliers/edit', {
        title: 'Sửa thông tin nhà cung cấp',
        supplier,
        error: error.message
      });
    }
  },

  // DELETE /suppliers/:id - Xóa
  async delete(req, res) {
    try {
      // Kiểm tra xem có sản phẩm nào đang sử dụng supplier này không
      const productCount = await Product.countDocuments({ supplierId: req.params.id });
      
      if (productCount > 0) {
        return res.redirect('/suppliers?error=Không thể xóa nhà cung cấp đang có sản phẩm');
      }
      
      const supplier = await Supplier.findByIdAndDelete(req.params.id);
      
      if (!supplier) {
        return res.status(404).render('error', {
          message: 'Không tìm thấy nhà cung cấp'
        });
      }
      
      res.redirect('/suppliers?success=Xóa nhà cung cấp thành công');
    } catch (error) {
      res.redirect('/suppliers?error=' + error.message);
    }
  }
};

module.exports = supplierController;