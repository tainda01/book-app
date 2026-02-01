import React, { useEffect, useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, TextInput, Text, FlatList, Image, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { addToCart } from '../utils/cart';
import { api } from '../utils/api';

const HomeScreen = () => {
  const API_URL = api;
  const [isSearching, setIsSearching] = useState(false);
  const [hotDeals, setHotDeals] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const navigation = useNavigation();

  const fetchCartCount = async () => {
    const cartData = await AsyncStorage.getItem('cart');
    const cartItems = cartData ? JSON.parse(cartData) : [];
    setCartCount(cartItems.length);
  };

  useFocusEffect(
    useCallback(() => {
      fetchCartCount();
    }, [])
  );

  useEffect(() => {
    fetchHotDeals();
    fetchNewArrivals();
  }, []);

  const fetchHotDeals = async () => {
    const response = await fetch(`${API_URL}/products?limit=4`);
    const data = await response.json();
    setHotDeals(data);
    setFilteredProducts(data); // Gán danh sách ban đầu vào danh sách đã lọc
  };

  const fetchNewArrivals = async () => {
    const response = await fetch(`${API_URL}/products?limit=4&sort=desc`);
    const data = await response.json();
    setNewArrivals(data);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setIsSearching(false); // Hiển thị danh sách mặc định
    } else {
      const filtered = hotDeals.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(filtered);
      setIsSearching(true); // Chuyển sang chế độ tìm kiếm
    }
  };


const renderProduct = ({ item }) => (
  <View style={styles.productContainer}>
    <Image source={{ uri: item.image }} style={styles.productImage} />
    <Text
      style={styles.productName}
      numberOfLines={2} // Giới hạn tối đa 2 dòng
      ellipsizeMode="tail" // Thêm dấu "..." nếu vượt quá
      onPress={() => navigation.navigate('DetailProduct', { product: item })}
    >
      {item.title}
    </Text>
    <Text style={styles.productPrice}>Price:${item.price}</Text>
    <View style={styles.ratingContainer}>
      <Text style={styles.productRating}>Rating star: {item.rating_star}</Text>
      <Ionicons name="star" size={16} color="gold" />
    </View>
    <TouchableOpacity
      style={styles.addToCartButton}
      onPress={() => {
        addToCart(item);
      }}
    >
      <Ionicons name="add-circle-outline" size={24} color="blue" />
    </TouchableOpacity>
  </View>
);


  return (
    <View style={styles.container}>

      {/* Banner */}
      <Image
        source={{
          uri: 'https://cdn0.fahasa.com/media/magentothem/banner7/ctthang12_herobanner_840x320.jpg',
        }}
        style={styles.bannerImage}
      />

      {/* Thanh tìm kiếm */}
      <TextInput
        style={styles.searchBar}
        placeholder="Tìm kiếm sản phẩm..."
        value={searchQuery}
        onChangeText={handleSearch}
      />

      {/* Hiển thị danh sách tìm kiếm nếu đang tìm */}
      {isSearching ? (
        <>
          <Text style={styles.sectionTitle}>Kết quả tìm kiếm 🔍</Text>
          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item._id.toString()}
            renderItem={renderProduct}
            horizontal={false}
            numColumns={2}
          />
        </>
      ) : (
        <>
          <Text style={styles.sectionTitle}>Hot Deals 🔥</Text>
          <FlatList
            data={hotDeals}
            keyExtractor={(item) => item._id.toString()}
            renderItem={renderProduct}
            horizontal={false}
            numColumns={2}
          />
          <Text style={styles.sectionTitle}>New Arrivals 🆕</Text>
          <FlatList
            data={newArrivals}
            keyExtractor={(item) => item._id.toString()}
            renderItem={renderProduct}
            horizontal={false}
            numColumns={2}
          />
        </>
      )}


      {/* Thanh điều hướng dưới cùng */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Ionicons name="home" size={24} color="black" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
          <Ionicons name="list" size={24} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cartIcon} onPress={() => navigation.navigate('Cart')}>
          <Ionicons name="cart-outline" size={28} color="red" />
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartCount}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Account')}>
          <Ionicons name="person" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  searchBar: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 3,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  bannerImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
    color: 'red',
  },
  productContainer: {
    width: '48%', 
    margin: '1%', 
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  productImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 5,
    lineHeight: 18, // Giãn dòng hợp lý
  },
  productPrice: {
    fontSize: 16,
    color: '#000',
    marginVertical: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productRating: {
    fontSize: 14,
    color: 'green',
  },
  addToCartButton: {
    marginTop: 5,
  },
  cartIcon: {
    marginRight: 16,
  },
  cartBadge: {
    position: 'absolute',
    right: -10,
    top: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartCount: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 50,
    backgroundColor: '#f0f0f0',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
});


export default HomeScreen;
