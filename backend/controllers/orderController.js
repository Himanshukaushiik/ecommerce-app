const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const sequelize = require('../config/database');

exports.placeOrder = async (req, res) => {
  const transaction = await sequelize.transaction();
  
  try {
    const cartItems = await Cart.findAll({
      where: { UserId: req.user.id },
      include: [Product]
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const totalAmount = cartItems.reduce((sum, item) => {
      return sum + (item.Product.price * item.quantity);
    }, 0);

    const order = await Order.create({
      UserId: req.user.id,
      totalAmount
    }, { transaction });

    for (const cartItem of cartItems) {
      await OrderItem.create({
        OrderId: order.id,
        ProductId: cartItem.ProductId,
        quantity: cartItem.quantity,
        price: cartItem.Product.price
      }, { transaction });

      // Update product stock
      await Product.update(
        { stock: sequelize.literal(`stock - ${cartItem.quantity}`) },
        { where: { id: cartItem.ProductId }, transaction }
      );
    }

    // Clear cart
    await Cart.destroy({
      where: { UserId: req.user.id },
      transaction
    });

    await transaction.commit();
    res.status(201).json({ orderId: order.id, totalAmount });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ message: 'Failed to place order' });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { UserId: req.user.id },
      include: [{
        model: OrderItem,
        include: [Product]
      }],
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
