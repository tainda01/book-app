import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  KeyboardAvoidingView,
  TextInput,
  Pressable,
  TouchableOpacity,
  Alert
} from "react-native";

import { MaterialIcons, MaterialCommunityIcons, Foundation } from "@expo/vector-icons";

import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { api } from "../utils/api"

const LoginScreen = ({ route, navigation }) => {
  const API_URL=api;
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    const checkUser = async () => {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        navigation.replace('Home');
      }
    };
    checkUser();
  }, []);

const handleLogin = async () => {
  if (!username || !password) {
    Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
    return;
  }

  try {
    const response = await axios.post(`${API_URL}/signin`, {
      username,
      password,
    });

    if (response.status === 200) {
      const { token, user } = response.data; // API trả về `user` kèm thông tin người dùng

      // Lưu thông tin vào AsyncStorage
      await AsyncStorage.setItem('authToken', token);
      await AsyncStorage.setItem('userInfo', JSON.stringify(user)); // Lưu thông tin người dùng dưới dạng chuỗi JSON

      Alert.alert('Thành công', 'Đăng nhập thành công');
      navigation.replace('Home');
    } else {
      Alert.alert('Lỗi', response.data.message || 'Đăng nhập thất bại');
    }
  } catch (error) {
    console.error('Lỗi đăng nhập:', error);
    if (error.response) {
      // Lỗi từ server
      Alert.alert('Lỗi', error.response.data.message || 'Đăng nhập thất bại');
    } else {
      // Lỗi kết nối
      Alert.alert('Lỗi', 'Không thể kết nối đến server');
    }
  }
};


  return (
    <SafeAreaView style={styles.main}>
      <View>
        <Image
          style={{ width: 200, height: 200, marginTop: 50 }}
          source={
            require('../assets/bookapp.JPG')
          }
        />
      </View>

      <KeyboardAvoidingView>
        <View style={{ alignItems: "center" }}>
          <Text
            style={styles.slogan} >
            Think different!
          </Text>
        </View>

        <View style={{ marginTop: 30 }}>
          <View
            style={styles.input}
          >
            <MaterialIcons
              style={{ marginLeft: 8 }}
              name="person"
              size={24}
              color="gray"
            />

            <TextInput
              value={username}
              autoCapitalize='none'
              onChangeText={setUsername}
              style={styles.textInput}
              placeholder="enter username"
            />
          </View>
        </View>

        <View style={{ marginTop: 10 }}>
          <View
            style={styles.input}
          >
            <MaterialIcons name="lock" size={24} color="gray" style={{ marginLeft: 8 }} />
            <TextInput
              value={password}
              autoCapitalize='none'
              onChangeText={setPassword}
              secureTextEntry={true}
              style={styles.textInput}
              placeholder="enter your Password"
            />
          </View>
        </View>

        <View
          style={styles.assitance}
        >

          <TouchableOpacity
            onPress={() => Alert.alert('Reset password', 'Sent to your mailbox, please check it!')}>
            <Text style={{ color: "#007FFF", fontWeight: "500" }}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

        </View>

        <View style={{ marginTop: 60 }} />

        <View style={{ flexDirection: 'row', alignSelf: 'center' }}>
          <TouchableOpacity
            onPress={handleLogin}
            style={styles.button}
          >
            <Text
              style={styles.btnText}
            >
              Login
            </Text>
          </TouchableOpacity>
        </View>


        <Pressable
          onPress={() => navigation.navigate('Register')}
          style={{ marginTop: 15 }}
        >
          <Text style={[styles.suggestion, { color: "orange" }]}>
            Become member? Sign Up!
          </Text>
        </Pressable>
        <Pressable
          onPress={() => navigation.navigate("Main")}
          style={{ marginTop: 15 }}
        >

        </Pressable>
      </KeyboardAvoidingView>


    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
  },
  slogan: {
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 12,
    color: "#041E42",
  },
  input: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#D0D0D0",
    paddingVertical: 5,
    borderRadius: 5,
    marginTop: 30,
  },
  textInput: {
    color: "black",
    marginVertical: 10,
    width: 300,
    fontSize: 16,
  },
  assitance: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  button: {
    width: 200,
    backgroundColor: "#6265AE",//"#FEBE10",
    borderRadius: 6,
    marginLeft: "auto",
    //marginRight: "auto",
    padding: 15
  },
  btnText: {
    textAlign: "center",
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  suggestion: {
    textAlign: "center",
    fontSize: 15
  },

});
