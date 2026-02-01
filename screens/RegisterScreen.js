import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import axios from 'axios';
import {api} from '../utils/api'

const RegisterScreen = ({ navigation }) => {
  const API_URL=api;
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleRegister = async () => {
    if (!username || !email || !password || !confirmPassword || !phone || !address) {
      Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin!');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Lỗi', 'Mật khẩu và xác nhận mật khẩu không khớp!');
      return;
    }

    const payload = { username, email, password,confirmPassword, address, phone };

    try {
      const response = await axios.post(`${API_URL}/signup`, payload);
      
      if (response.status === 200 || response.status === 201) {
        Alert.alert('Thành công', 'Đăng ký tài khoản thành công');
        navigation.navigate('Login');
      } else {
        Alert.alert('Lỗi', response.data.message || 'Đăng ký thất bại');
      }
    } catch (error) {
      console.error('Lỗi đăng ký:', error);
      if (error.response) {
        // Lỗi từ server
        Alert.alert('Lỗi', error.response.data.message || 'Đăng ký thất bại');
      } else {
        // Lỗi kết nối
        Alert.alert('Lỗi', 'Không thể kết nối đến server');
      }
    }
  };


  return (
    <View style={styles.container}>
      <Text style={styles.title}>ĐĂNG KÝ TÀI KHOẢN</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirm password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <TextInput
        style={styles.input}
        placeholder="Address"
        value={address}
        onChangeText={setAddress}
      />
      <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
        <Text style={styles.registerButtonText}>ĐĂNG KÝ NGAY</Text>
      </TouchableOpacity>
      <Text style={styles.orText}>Hoặc đăng nhập với</Text>
      <View style={styles.socialButtonsContainer}>
        <TouchableOpacity style={styles.socialButtonFacebook}>
          <Text style={styles.socialButtonText}>FACEBOOK</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButtonGoogle}>
          <Text style={styles.socialButtonText}>GOOGLE</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.footerText}>
        Bạn đã có tài khoản?{' '}
        <Text
          style={styles.loginText}
          onPress={() => navigation.navigate('Login')}>
          Đăng nhập ngay
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#000',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 10,
    backgroundColor: '#f9f9f9',
  },
  registerButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: 10,
  },
  registerButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  orText: {
    textAlign: 'center',
    marginVertical: 10,
    color: '#000',
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  socialButtonFacebook: {
    backgroundColor: '#4267B2',
    padding: 10,
    borderRadius: 5,
    width: '45%',
    alignItems: 'center',
  },
  socialButtonGoogle: {
    backgroundColor: '#DB4437',
    padding: 10,
    borderRadius: 5,
    width: '45%',
    alignItems: 'center',
  },
  socialButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  footerText: {
    textAlign: 'center',
    color: '#000',
  },
  loginText: {
    color: '#007bff',
    fontWeight: 'bold',
  },
});

export default RegisterScreen;