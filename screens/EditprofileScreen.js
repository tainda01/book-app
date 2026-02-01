import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";

const EditProfileScreen = ({ navigation }) => {
  const [profile, setProfile] = useState({
    avatar: "", 
    username: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const userData = await AsyncStorage.getItem("user");
      if (userData !== null) {
        setProfile(JSON.parse(userData));
      }
    } catch (error) {
      console.log("Error fetching user data:", error);
    }
  };

  const handleInputChange = (field, value) => {
    setProfile((prevProfile) => ({ ...prevProfile, [field]: value }));
  };

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem("user", JSON.stringify(profile));
      navigation.goBack();
    } catch (error) {
      console.log("Error saving user data:", error);
    }
  };

  const handleAvatarUpdate = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert("Permission required", "You need to enable permissions to update the avatar.");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
      });

      if (!result.canceled) {
        const newAvatar = result.assets[0].uri; // Đường dẫn ảnh được chọn
        setProfile((prevProfile) => ({ ...prevProfile, avatar: newAvatar }));
      }
    } catch (error) {
      console.log("Error picking image:", error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>The information to update</Text>
        <TouchableOpacity onPress={handleSave}>
          <Ionicons name="checkmark" size={24} color="#2196F3" />
        </TouchableOpacity>
      </View>

      {/* Avatar Update Section */}
      <View style={styles.avatarContainer}>
        <TouchableOpacity onPress={handleAvatarUpdate}>
          <Image
            source={
              profile.avatar
                ? { uri: profile.avatar }
                : require("../assets/bookapp.JPG") // Avatar mặc định
            }
            style={styles.avatar}
          />
          <Ionicons
            name="camera"
            size={20}
            color="#fff"
            style={styles.cameraIcon}
          />
        </TouchableOpacity>
      </View>

      {/* Form Section */}
      <View style={styles.form}>
        <View style={styles.inputRow}>
          <Ionicons name="at-outline" size={20} color="#2196F3" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Username"
            value={profile.username}
            onChangeText={(value) => handleInputChange("username", value)}
          />
        </View>
        <View style={styles.inputRow}>
          <Ionicons name="mail-outline" size={20} color="#2196F3" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={profile.email}
            onChangeText={(value) => handleInputChange("email", value)}
          />
        </View>
        <View style={styles.inputRow}>
          <Ionicons name="call-outline" size={20} color="#2196F3" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            value={profile.phone}
            onChangeText={(value) => handleInputChange("phoneNumber", value)}
          />
        </View>
          <View style={styles.inputRow}>
          <Ionicons name="pin" size={20} color="#2196F3" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Address"
            value={profile.address}
            onChangeText={(value) => handleInputChange("Address", value)}
          />
        </View>
      </View>

      {/* Update Button */}
      <TouchableOpacity style={styles.updateButton} onPress={handleSave}>
        <Text style={styles.updateButtonText}>Update</Text>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color:"green"
  },
  avatarContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#2196F3",
  },
  cameraIcon: {
    position: "absolute",
    bottom: 0,
    right: 10,
    backgroundColor: "#2196F3",
    borderRadius: 15,
    padding: 5,
  },
  form: {
    marginTop: 20,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  updateButton: {
    marginTop: 20,
    backgroundColor: "#2196F3",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  updateButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default EditProfileScreen;
