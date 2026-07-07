const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// GET /api/messages  (admin only)
const getAll = async (req, res) => {
  try {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return res.json({ success: true, data: messages });
  } catch (err) {
    console.error('Get messages error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// POST /api/messages  (public)
const create = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format.' });
    }

    const newMessage = await prisma.message.create({
      data: { name, email, subject, message },
    });

    return res.status(201).json({ success: true, message: 'Message sent successfully.', data: newMessage });
  } catch (err) {
    console.error('Create message error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// DELETE /api/messages/:id  (admin only)
const remove = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await prisma.message.findUnique({ where: { id } });

    if (!existing) {
      return res.status(404).json({ success: false, message: 'Message not found.' });
    }

    await prisma.message.delete({ where: { id } });
    return res.json({ success: true, message: 'Message deleted.' });
  } catch (err) {
    console.error('Delete message error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// GET /api/messages/stats  (admin only - for dashboard)
const getStats = async (req, res) => {
  try {
    const [productCount, categoryCount, messageCount] = await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.message.count(),
    ]);

    return res.json({
      success: true,
      data: { products: productCount, categories: categoryCount, messages: messageCount },
    });
  } catch (err) {
    console.error('Get stats error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

module.exports = { getAll, create, remove, getStats };
