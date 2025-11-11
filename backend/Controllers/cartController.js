import db from "../config/db.js";

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    
    if (!userId || !productId || !quantity) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    const existing = await db('cart').where({ user_id: userId, product_id: productId, status: 'active' }).first();
    
    if (existing) {
      await db('cart')
        .where({ user_id: userId, product_id: productId, status: 'active' })
        .increment('quantity', quantity);
    } else {
      await db('cart').insert({ user_id: userId, product_id: productId, quantity, status: 'active' });
    }
    
    return res.status(200).json({ message: 'Item added to cart successfully' });
  } catch (err) {
    console.error('Add to cart error:', err);
    return res.status(500).json({ message: 'Failed to add item to cart' });
  }
};

// Get cart items
export const getCartItems = async (req, res) => {
  try {
    const { userId } = req.params;
    
    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }
    
    const items = await db('cart')
      .join('products', 'cart.product_id', 'products.id')
      .select('cart.id', 'cart.quantity', 'cart.status', 'products.id as product_id', 'products.name', 'products.price', 'products.images')
      .where('cart.user_id', userId);
    
    // Parse images JSON and get first image
    const formattedItems = items.map(item => {
      let firstImage = null;
      if (item.images) {
        try {
          const imageArray = JSON.parse(item.images);
          firstImage = imageArray.length > 0 ? imageArray[0] : null;
        } catch (e) {
          firstImage = item.images; // fallback if not JSON
        }
      }
      return {
        ...item,
        firstImage,
        isOrdered: item.status === 'ordered'
      };
    });
    
    return res.status(200).json({ cartItems: formattedItems });
  } catch (err) {
    console.error('Get cart items error:', err);
    return res.status(500).json({ message: 'Failed to fetch cart items' });
  }
};

// Update cart item quantity
export const updateCartQuantity = async (req, res) => {
  try {
    const { cartId } = req.params;
    const { quantity } = req.body;
    
    if (!cartId || !quantity) {
      return res.status(400).json({ message: 'Cart ID and quantity are required' });
    }
    
    const updated = await db('cart').where('id', cartId).update({ quantity });
    
    if (updated === 0) {
      return res.status(404).json({ message: 'Cart item not found' });
    }
    
    return res.status(200).json({ message: 'Cart item updated successfully' });
  } catch (err) {
    console.error('Update cart quantity error:', err);
    return res.status(500).json({ message: 'Failed to update cart item' });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const { cartId } = req.params;
    
    if (!cartId) {
      return res.status(400).json({ message: 'Cart ID is required' });
    }
    
    const deleted = await db('cart').where('id', cartId).del();
    
    if (deleted === 0) {
      return res.status(404).json({ message: 'Cart item not found' });
    }
    
    return res.status(200).json({ message: 'Item removed from cart successfully' });
  } catch (err) {
    console.error('Remove from cart error:', err);
    return res.status(500).json({ message: 'Failed to remove item from cart' });
  }
};

// Mark cart items as ordered
export const markCartAsOrdered = async (req, res) => {
  try {
    const { userId } = req.params;
    
    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }
    
    await db('cart').where({ user_id: userId, status: 'active' }).update({ status: 'ordered' });
    
    return res.status(200).json({ message: 'Cart items marked as ordered successfully' });
  } catch (err) {
    console.error('Mark cart as ordered error:', err);
    return res.status(500).json({ message: 'Failed to mark cart as ordered' });
  }
};