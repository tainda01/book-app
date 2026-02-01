import AsyncStorage from '@react-native-async-storage/async-storage';

const addToCart = async (product) => {
  try {
    let cart = await AsyncStorage.getItem('cart');
    cart = cart ? JSON.parse(cart) : [];

    const index = cart.findIndex(item => item._id === product._id);
    if (index !== -1) {

      cart[index].quantity += 1;
    } else {

      product.quantity = 1;
      cart.push(product);
    }

    await AsyncStorage.setItem('cart', JSON.stringify(cart));
    alert('Sản phẩm đã được thêm vào giỏ hàng');
  } catch (error) {
    alert('Lỗi khi thêm sản phẩm vào giỏ hàng: ', error);
  }
};
const updateCartQuantity = async (productId, quantity) => {
  try {
    const cart = await AsyncStorage.getItem('cart');
    const cartItems = cart ? JSON.parse(cart) : [];

    const updatedCartItems = cartItems.map((item) =>
      item._id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
    );

    await AsyncStorage.setItem('cart', JSON.stringify(updatedCartItems));
  } catch (error) {
    console.error('Error updating cart quantity:', error);
  }
};

const removeFromCart = async (productId) => {
  try {
    let cart = await AsyncStorage.getItem('cart');
    cart = cart ? JSON.parse(cart) : [];

    const updatedCart = cart.filter(item => item._id !== productId);

    await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
    console.log('Sản phẩm đã được xóa khỏi giỏ hàng');
  } catch (error) {
    console.error('Lỗi khi xóa sản phẩm khỏi giỏ hàng: ', error);
  }
};
const getCart = async () => {
  try {
    let cart = await AsyncStorage.getItem('cart');
    cart = cart ? JSON.parse(cart) : [];
    return cart;
  } catch (error) {
    console.error('Lỗi khi lấy giỏ hàng: ', error);
    return [];
  }
};
const clearCart = async () => {
  try {
    await AsyncStorage.removeItem('cart');
    console.log('Giỏ hàng đã được xóa');
  } catch (error) {
    console.error('Lỗi khi xóa giỏ hàng: ', error);
  }
};
export {addToCart,removeFromCart,getCart,clearCart,updateCartQuantity};