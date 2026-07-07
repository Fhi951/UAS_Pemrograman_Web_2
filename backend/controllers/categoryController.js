const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// GET /api/categories
const getAll = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { name: 'asc' },
    });
    return res.json({ success: true, data: categories });
  } catch (err) {
    console.error('Get categories error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// GET /api/categories/:id
const getOne = async (req, res) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { products: true, _count: { select: { products: true } } },
    });

    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    return res.json({ success: true, data: category });
  } catch (err) {
    console.error('Get category error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// POST /api/categories
const create = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    const existing = await prisma.category.findUnique({ where: { name: name.trim() } });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Category already exists.' });
    }

    const category = await prisma.category.create({
      data: { name: name.trim() },
      include: { _count: { select: { products: true } } },
    });

    return res.status(201).json({ success: true, message: 'Category created.', data: category });
  } catch (err) {
    console.error('Create category error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// PUT /api/categories/:id
const update = async (req, res) => {
  try {
    const { name } = req.body;
    const id = parseInt(req.params.id);

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    const existing = await prisma.category.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    const duplicate = await prisma.category.findFirst({ where: { name: name.trim(), NOT: { id } } });
    if (duplicate) {
      return res.status(409).json({ success: false, message: 'Category name already taken.' });
    }

    const category = await prisma.category.update({
      where: { id },
      data: { name: name.trim() },
      include: { _count: { select: { products: true } } },
    });

    return res.json({ success: true, message: 'Category updated.', data: category });
  } catch (err) {
    console.error('Update category error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// DELETE /api/categories/:id
const remove = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await prisma.category.findUnique({
      where: { id },
      include: { _count: { select: { products: true } } },
    });

    if (!existing) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    if (existing._count.products > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category with ${existing._count.products} product(s). Move or delete products first.`,
      });
    }

    await prisma.category.delete({ where: { id } });
    return res.json({ success: true, message: 'Category deleted.' });
  } catch (err) {
    console.error('Delete category error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getAll, getOne, create, update, remove };
