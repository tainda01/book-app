import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { clearCart } from "../utils/cart";

const AccountScreen = ({ navigation }) => {
  const [user, setUser] = useState({
    name: "Pham Nhat Duy",
    username: "duypn",
    email: "duypn@uit.edu.vn",
    phone: "1-570-236-7033",
    address: "7682, new road, kilcoole",
  });

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem("userInfo");
      if (userData !== null) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.log("Error fetching user data", error);
    }
  };

  const handleEditProfile = () => {
    navigation.navigate("EditProfile");
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userInfo");
    await AsyncStorage.removeItem("authToken");
    clearCart();
    navigation.replace("Login");
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Image
          source={require("../assets/bookapp.JPG")}
          style={styles.avatar}
        />
        <View style={styles.headerText}>
          <Text style={styles.name}>{user.name}</Text>
          <TouchableOpacity onPress={handleEditProfile}>
            <Ionicons name="create-outline" size={20} color="black" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Profile Information */}
      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Ionicons name="person-outline" size={24} color="#2196F3" />
          <Text style={styles.infoText}>{user.username}</Text>
        </View>
        <View style={styles.infoRow}>
          <MaterialIcons name="email" size={24} color="#2196F3" />
          <Text style={styles.infoText}>{user.email}</Text>
        </View>
        <View style={styles.infoRow}>
          <FontAwesome name="phone" size={24} color="#2196F3" />
          <Text style={styles.infoText}>{user.phone}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={24} color="#2196F3" />
          <Text style={styles.infoText}>{user.address}</Text>
        </View>
      </View>

      {/* Social Media Links */}
      <View style={styles.socialLinks}>
        <Ionicons name="logo-facebook" size={32} color="#3b5998" />
        <Ionicons name="logo-instagram" size={32} color="#C13584" />
        <Ionicons name="logo-twitter" size={32} color="#1DA1F2" />
        <Ionicons name="logo-linkedin" size={32} color="#0077b5" />
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>LOG OUT</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    marginVertical: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  headerText: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginRight: 5,
  },
  // title: {
  //   fontSize: 14,
  //   color: "#555",
  // },
  infoContainer: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  infoText: {
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },
  socialLinks: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },
  logoutButton: {
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 20,
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default AccountScreen;
