import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const PaymentcomfirmScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thanh toán thành công!</Text>
      <Text>Cảm ơn bạn đã mua hàng với chúng tôi.</Text>
      <Button 
        title="Quay về trang chủ" 
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default PaymentcomfirmScreen;
