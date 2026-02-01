import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { clearCart } from '../utils/cart';
import { api } from '../utils/api';

const PaymentScreen = ({ navigation, route }) => {
  const { cart } = route.params; // Dữ liệu giỏ hàng được truyền từ màn hình trước
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [customerInfo, setCustomerInfo] = useState(null);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    const fetchCustomerInfo = async () => {
      try {
        const user = await AsyncStorage.getItem('userInfo');
        if (user) {
          const parsedUser = JSON.parse(user); // Phân tích chuỗi JSON thành object
          const { username, phone, address } = parsedUser; // Lấy thông tin người dùng
          setCustomerInfo({ username, phone, address });
        } else {
          console.error('No user info found in AsyncStorage');
        }
      } catch (error) {
        console.error('Error fetching user info:', error);
      }
    };
    fetchCustomerInfo();
  }, []);

  

  const handlePayment = async () => {
    if (!cardNumber || !expiryDate || !cvv || !cardHolder) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin thanh toán!');
      return;
    }

    if (!customerInfo) {
      Alert.alert('Lỗi', 'Không tìm thấy thông tin khách hàng!');
      return;
    }

    try {
      const response = await fetch(`${api}/order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: customerInfo.username,
          phone: customerInfo.phone,
          address: customerInfo.address,
          total,
          cart,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Thành công', 'Thanh toán thành công!');
        clearCart(); // Xóa giỏ hàng sau khi thanh toán
        navigation.navigate('Home'); // Quay lại trang chủ
      } else {
        Alert.alert('Lỗi', data.message || 'Đã xảy ra lỗi trong quá trình thanh toán.');
      }
    } catch (error) {
      console.error('Payment Error:', error);
      Alert.alert('Lỗi', 'Không thể kết nối tới máy chủ. Vui lòng thử lại!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thông tin thanh toán</Text>

      <TextInput
        style={styles.input}
        placeholder="Số thẻ"
        keyboardType="numeric"
        value={cardNumber}
        onChangeText={setCardNumber}
      />
      <TextInput
        style={styles.input}
        placeholder="Ngày hết hạn (MM/YY)"
        keyboardType="numeric"
        value={expiryDate}
        onChangeText={setExpiryDate}
      />
      <TextInput
        style={styles.input}
        placeholder="CVV"
        keyboardType="numeric"
        secureTextEntry
        value={cvv}
        onChangeText={setCvv}
      />
      <TextInput
        style={styles.input}
        placeholder="Tên chủ thẻ"
        value={cardHolder}
        onChangeText={setCardHolder}
      />

      <Button title="Xác nhận thanh toán" onPress={handlePayment} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
});

export default PaymentScreen;
