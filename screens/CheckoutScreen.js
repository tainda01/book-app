import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, Image, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CheckoutScreen = ({ route, navigation }) => {
  const { cart } = route.params;
  const [customerInfo, setCustomerInfo] = useState(null);

  useEffect(() => {
    const fetchCustomerInfo = async () => {
      const info = await AsyncStorage.getItem('userInfo');
      setCustomerInfo(info ? JSON.parse(info) : { name: 'Guest', email: 'guest@example.com' });
    };
    fetchCustomerInfo();
  }, []);


  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={styles.title}>Thông tin khách hàng</Text>
      {customerInfo && (
        <>
          <Text>Tên: {customerInfo.username}</Text>
          <Text>Email: {customerInfo.email}</Text>
          <Text>Phone: {customerInfo.phone}</Text>
          <Text>Address: {customerInfo.address}</Text>
        </>
      )}
      <Text style={styles.title}>Sản phẩm trong giỏ hàng</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.title}</Text>
              <Text>Số lượng: {item.quantity}</Text>
              <Text>Giá: ${item.price.toFixed(2)}</Text>
            </View>
          </View>
        )}
      />
      <Button 
        title="Thanh toán" 
        onPress={() => navigation.navigate('Payment',{cart})}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  cartItem: {
    flexDirection: 'row',
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  productImage: {
    width: 80,
    height: 80,
    marginRight: 10,
    resizeMode: 'contain',
  },
  productInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CheckoutScreen;
