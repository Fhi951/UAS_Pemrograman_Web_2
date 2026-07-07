const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

// GET /api/products
const getAll = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {};
    if (category) where.categoryId = parseInt(category);
    if (search) where.name = { contains: search, mode: 'insensitive' };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { category: true },
        orderBy: { createdAt: 'desc' },
        skip,
        take: parseInt(limit),
      }),
      prisma.product.count({ where }),
    ]);

    return res.json({
      success: true,
      data: products,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (err) {
    console.error('Get products error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// GET /api/products/:id
const getOne = async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { category: true },
    });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    return res.json({ success: true, data: product });
  } catch (err) {
    console.error('Get product error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// POST /api/products
const create = async (req, res) => {
  try {
    const { name, categoryId, price, description, stock } = req.body;

    if (!name || !categoryId || !price || !description) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: 'Name, categoryId, price, and description are required.' });
    }

    const categoryExists = await prisma.category.findUnique({ where: { id: parseInt(categoryId) } });
    if (!categoryExists) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: 'Category not found.' });
    }

    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const product = await prisma.product.create({
      data: {
        name,
        categoryId: parseInt(categoryId),
        price: parseInt(price),
        description,
        image,
        stock: parseInt(stock) || 0,
      },
      include: { category: true },
    });

    return res.status(201).json({ success: true, message: 'Product created.', data: product });
  } catch (err) {
    if (req.file) fs.unlinkSync(req.file.path);
    console.error('Create product error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// PUT /api/products/:id
const update = async (req, res) => {
  try {
    const { name, categoryId, price, description, stock } = req.body;
    const id = parseInt(req.params.id);

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    let image = existing.image;
    if (req.file) {
      // Delete old image if it's not a seed image
      if (existing.image && !existing.image.includes('turbo_kit') && !existing.image.includes('intercooler') &&
          !existing.image.includes('coilover') && !existing.image.includes('muffler')) {
        const oldPath = path.join(__dirname, '..', existing.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      image = `/uploads/${req.file.filename}`;
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(categoryId && { categoryId: parseInt(categoryId) }),
        ...(price && { price: parseInt(price) }),
        ...(description && { description }),
        ...(stock !== undefined && { stock: parseInt(stock) }),
        image,
      },
      include: { category: true },
    });

    return res.json({ success: true, message: 'Product updated.', data: product });
  } catch (err) {
    if (req.file) fs.unlinkSync(req.file.path);
    console.error('Update product error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// DELETE /api/products/:id
const remove = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await prisma.product.findUnique({ where: { id } });

    if (!existing) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    // Delete image file if not a seed image
    if (existing.image && !existing.image.includes('turbo_kit') && !existing.image.includes('intercooler') &&
        !existing.image.includes('coilover') && !existing.image.includes('muffler')) {
      const imgPath = path.join(__dirname, '..', existing.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await prisma.product.delete({ where: { id } });
    return res.json({ success: true, message: 'Product deleted.' });
  } catch (err) {
    console.error('Delete product error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getAll, getOne, create, update, remove };
