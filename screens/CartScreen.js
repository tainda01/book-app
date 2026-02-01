import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getCart, removeFromCart, clearCart, updateCartQuantity } from '../utils/cart';

const CartScreen = () => {
  const [cart, setCart] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const cartData = await getCart();
    setCart(cartData);
  };

  const handleRemove = async (productId) => {
    await removeFromCart(productId);
    fetchCart();
  };

  const handleQuantityChange = async (productId, quantity) => {
    await updateCartQuantity(productId, quantity);
    fetchCart();
  };

  const handleCheckout = () => {
    navigation.navigate('Checkout', { cart});
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      {cart.length === 0 ? (
        <Text style={styles.emptyCartText} onPress={() => navigation.navigate('Home')}>Giỏ hàng trống! Quay lại trang chủ?</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{item.title}</Text>
                  <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
                  <View style={styles.quantityContainer}>
                    <TouchableOpacity
                      onPress={() => handleQuantityChange(item._id, item.quantity - 1)}
                    >
                      <Text style={styles.quantityButton}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{item.quantity}</Text>
                    <TouchableOpacity
                      onPress={() => handleQuantityChange(item._id, item.quantity + 1)}
                    >
                      <Text style={styles.quantityButton}>+</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.totalPrice}>
                    Total: ${(item.price * item.quantity).toFixed(2)}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => handleRemove(item._id)} style={styles.removeButton}>
                  <Text style={styles.removeButtonText}>X</Text>
                </TouchableOpacity>
              </View>
            )}
          />
          <View style={styles.totalAmountContainer}>
            <Text style={styles.totalAmountText}>Total Amount: ${totalAmount.toFixed(2)}</Text>
            <TouchableOpacity onPress={handleCheckout} style={styles.checkoutButton}>
              <Text style={styles.checkoutButtonText}>CHECKOUT</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  emptyCartText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
    backgroundColor:'#00FFFF'
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  productImage: {
    width: 60,
    height: 60,
    marginRight: 10,
    resizeMode: 'contain',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  productPrice: {
    fontSize: 14,
    color: '#333',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  quantityButton: {
    fontSize: 20,
    paddingHorizontal: 10,
  },
  quantityText: {
    fontSize: 16,
    paddingHorizontal: 10,
  },
  totalPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 5,
  },
  removeButton: {
    marginLeft: 10,
    padding: 5,
    backgroundColor: '#ff4444',
    borderRadius: 4,
  },
  removeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  totalAmountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
  totalAmountText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  checkoutButton: {
    backgroundColor: '#ff4500',
    padding: 10,
    borderRadius: 5,
  },
  checkoutButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default CartScreen;
