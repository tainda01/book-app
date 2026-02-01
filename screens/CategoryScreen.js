import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { addToCart } from '../utils/cart';
import { api } from '../utils/api';

const CategoryScreen = ({ navigation }) => {
  const API_URL = api;
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetchCategories();
    fetchNewestProducts();
  }, []);
  
  // Hàm lấy danh sách danh mục
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/category`);
      const data = await response.json();

      const categoriesWithDetails = data.map((category) => ({
        name: category,
        image: require(`../assets/images/${category.toLowerCase()}.PNG`), 
      }));

      setCategories(categoriesWithDetails);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };
  
  const categoryImages = {
  skill: require('../assets/images/skill.PNG'),
  children: require('../assets/images/children.PNG'),
  literature: require('../assets/images/literature.PNG'),
  comicmanga: require('../assets/images/comic-manga.PNG'),
  teenagers: require('../assets/images/teenagers.PNG'),
};


  // Hàm lấy danh sách sản phẩm mới nhất
  const fetchNewestProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      setProducts(data); // Lưu sản phẩm mới nhất vào trạng thái products
      setDisplayedProducts(data); // Hiển thị sản phẩm mới nhất khi mở màn hình
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  // Hàm lấy sản phẩm theo danh mục
  const fetchProductsByCategory = async (category) => {
    try {
      const response = await fetch(`${API_URL}/products_category/${category}`);
      const data = await response.json();
      setDisplayedProducts(data); // Cập nhật danh sách hiển thị theo danh mục
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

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

  // Hàm xử lý khi chọn một danh mục
  const handleCategorySelect = (category) => {
    if (category) {
      fetchProductsByCategory(category);
    } else {
      setDisplayedProducts(products); // Hiển thị lại sản phẩm mới nhất nếu không chọn danh mục nào
    }
  };


const renderCategory = ({ item }) => (
  <TouchableOpacity
    style={styles.categoryCircle}
    onPress={() => handleCategorySelect(item.name)}
  >
    <Image source={item.image} style={styles.categoryImage} />
    <Text style={styles.categoryTextCircle}>{item.name}</Text>
  </TouchableOpacity>
);

  const renderProduct = ({ item }) => (
    <View style={styles.productContainer}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <Text
        style={styles.productName}
        numberOfLines={2}
        onPress={() => navigation.navigate('DetailProduct', { product: item })}
      >
        {item.title}
      </Text>
      <Text style={styles.productPrice}>${item.price}</Text>
      <View style={styles.ratingContainer}>
        <Text style={styles.productRating}>{item.rating_star}</Text>
        <Ionicons name="star" size={16} color="gold" />
      </View>
      <TouchableOpacity style={styles.addToCartButton} onPress={() => addToCart(item)}>
        <Ionicons name="add-circle-outline" size={24} color="blue" />
      </TouchableOpacity>
    </View>
  );

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Account')}>
            <Ionicons name="person-circle-outline" size={28} color="black" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.cartIcon} onPress={() => navigation.navigate('Cart')}>
            <Ionicons name="cart-outline" size={28} color="red" />
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartCount}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, cartCount]);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Categories</Text>
        <FlatList
          data={categories}
          horizontal
          keyExtractor={(item) => item.name}
          renderItem={renderCategory}
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={{
            paddingHorizontal: 10,
          }}
        />

      <Text style={styles.sectionTitle}>Products</Text>
      <FlatList
        data={displayedProducts || []}
        keyExtractor={(item, index) => (item && item._id ? item._id.toString() : index.toString())}
        renderItem={renderProduct}
        numColumns={2}
        columnWrapperStyle={styles.row}
      />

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
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginHorizontal: 10,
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  // categoryList: {
  //   marginBottom: 20,
  // },
  categoryCircle: {
    width: 80,
    height: 80,
    borderRadius: 40, // Biến phần tử thành hình tròn
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0', // Màu nền của danh mục
    marginHorizontal: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3, // Đổ bóng trên Android
  },
  categoryImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain', // Đảm bảo hình ảnh không bị méo
    borderRadius: 25, // Làm tròn góc cho ảnh
  },
  categoryTextCircle: {
    marginTop: 5,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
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
    marginVertical: 5,
  },
  productPrice: {
    fontSize: 16,
    color: '#000',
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
  row: {
    flex: 1,
    justifyContent: 'space-between',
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

export default CategoryScreen;
