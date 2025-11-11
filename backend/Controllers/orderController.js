import db from "../config/db.js";

// Get all orders for admin
export const getAllOrders = async (req, res) => {
  try {
    const orders = await db('orders')
      .join('users', 'orders.user_id', 'users.id')
      .select('orders.*', 'users.full_name as customer_name', 'users.email as customer_email')
      .orderBy('orders.created_at', 'desc');
    
    return res.status(200).json({ orders });
  } catch (err) {
    console.error('Get orders error:', err);
    return res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

// Create new order
export const createOrder = async (req, res) => {
  try {
    const { userId, cartItems, totalAmount, shippingFee, shippingAddress } = req.body;
    
    if (!userId || !cartItems || !totalAmount) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart items are required' });
    }
    
    // Create order
    const [orderId] = await db('orders').insert({
      user_id: userId,
      total_amount: totalAmount,
      shipping_fee: shippingFee || 0,
      shipping_address: JSON.stringify(shippingAddress || {}),
      status: 'Pending'
    });
    
    // Create order items
    const orderItems = cartItems.map(item => ({
      order_id: orderId,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price
    }));
    
    await db('order_items').insert(orderItems);
    
    return res.status(201).json({ message: 'Order created successfully', orderId });
  } catch (err) {
    console.error('Create order error:', err);
    return res.status(500).json({ message: 'Failed to create order' });
  }
};

// Get order details with items
export const getOrderDetails = async (req, res) => {
  try {
    const { orderId } = req.params;
    
    if (!orderId) {
      return res.status(400).json({ message: 'Order ID is required' });
    }
    
    const order = await db('orders')
      .join('users', 'orders.user_id', 'users.id')
      .select('orders.*', 'users.full_name as customer_name', 'users.email as customer_email')
      .where('orders.id', orderId)
      .first();
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    const orderItems = await db('order_items')
      .join('products', 'order_items.product_id', 'products.id')
      .select('order_items.*', 'products.name as product_name', 'products.images')
      .where('order_items.order_id', orderId);
    
    // Parse images for each item
    const formattedItems = orderItems.map(item => {
      let firstImage = null;
      if (item.images) {
        try {
          const imageArray = JSON.parse(item.images);
          firstImage = imageArray.length > 0 ? imageArray[0] : null;
        } catch (e) {
          firstImage = item.images;
        }
      }
      return { ...item, firstImage };
    });
    
    return res.status(200).json({ order, items: formattedItems });
  } catch (err) {
    console.error('Get order details error:', err);
    return res.status(500).json({ message: 'Failed to fetch order details' });
  }
};

// Get user orders with items
export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;
    
    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }
    
    const orders = await db('orders')
      .select('*')
      .where('user_id', userId)
      .orderBy('created_at', 'desc');
    
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const orderItems = await db('order_items')
          .join('products', 'order_items.product_id', 'products.id')
          .select('order_items.*', 'products.name as product_name', 'products.images')
          .where('order_items.order_id', order.id);
        
        const formattedItems = orderItems.map(item => {
          let firstImage = null;
          if (item.images) {
            try {
              const imageArray = JSON.parse(item.images);
              firstImage = imageArray.length > 0 ? imageArray[0] : null;
            } catch (e) {
              firstImage = item.images;
            }
          }
          return { ...item, firstImage };
        });
        
        return { ...order, items: formattedItems };
      })
    );
    
    return res.status(200).json({ orders: ordersWithItems });
  } catch (err) {
    console.error('Get user orders error:', err);
    return res.status(500).json({ message: 'Failed to fetch user orders' });
  }
};