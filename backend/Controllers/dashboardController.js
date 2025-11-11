import db from "../config/db.js";

export const getDashboardStats = async (req, res) => {
  try {
    // Total Sales - sum of all order totals
    const totalSalesResult = await db('orders')
      .sum('total_amount as total_sales')
      .first();
    const totalSales = totalSalesResult.total_sales || 0;

    // Pending Orders count (assuming orders have a status field, or count all orders)
    const pendingOrdersResult = await db('orders')
      .count('id as pending_count')
      .first();
    const pendingOrders = pendingOrdersResult.pending_count || 0;

    // Total Users count
    const totalUsersResult = await db('users')
      .count('id as user_count')
      .first();
    const totalUsers = totalUsersResult.user_count || 0;

    // Low Stock Items (stock < 30) and Out of Stock Items (stock = 0)
    const lowStockResult = await db('products')
      .count('id as low_stock_count')
      .where('stock', '<', 30)
      .first();
    const lowStockItems = lowStockResult.low_stock_count || 0;

    return res.json({
      totalSales,
      pendingOrders,
      totalUsers,
      lowStockItems
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return res.status(500).json({ message: 'Failed to fetch dashboard stats' });
  }
};

export const getLowStockProducts = async (req, res) => {
  try {
    const lowStockProducts = await db('products')
      .select('*')
      .where('stock', '<', 30)
      .orderBy('stock', 'asc');

    return res.json({ products: lowStockProducts });
  } catch (error) {
    console.error('Low stock products error:', error);
    return res.status(500).json({ message: 'Failed to fetch low stock products' });
  }
};