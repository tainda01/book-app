import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Button,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import axios from 'axios';
import { addToCart } from '../utils/cart';
import { api } from "../utils/api";


const ProductDetailScreen = ({ route, navigation }) => {
  const product = route.params.product;

  const [comments, setComments] = useState([]); // Danh sách bình luận từ server
  const [commentText, setCommentText] = useState(''); // Bình luận mới từ người dùng
  const API_URL = api; 
  
  // Fetch danh sách bình luận từ server khi màn hình được tải
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await axios.get(`${API_URL}/comment/${product._id}`);
        setComments(response.data); // Giả sử API trả về danh sách bình luận dưới dạng mảng
      } catch (error) {
        console.error('Lỗi khi lấy bình luận:', error);
        Alert.alert('Lỗi', 'Không thể tải bình luận từ server.');
      }
    };

    fetchComments();
  }, [product._id]);

  // Xử lý thêm bình luận mới
  const handleAddComment = async () => {
    if (commentText.trim() === '') {
      Alert.alert('Lỗi', 'Bình luận không được để trống!');
      return;
    }

    const newComment = {
      product_id: product._id,
      content: commentText
    };

    try {
      const response = await axios.post(`${API_URL}/comment`, newComment);
      setComments((prevComments) => [...prevComments, response.data]); 
      setCommentText('');
    } catch (error) {
      console.error('Lỗi khi gửi bình luận:', error);
      Alert.alert('Lỗi', 'Không thể gửi bình luận lên server.');
    }
  };

  const renderComment = ({ item }) => (
    <View style={styles.comment}>
      <Text style={styles.commentText}>{item.content}</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          {/* Hình ảnh sản phẩm */}
          <Image source={{ uri: product.image }} style={styles.image} />
          {/* Tên sản phẩm */}
          <Text style={styles.name}>{product.title}</Text>
          {/* Giá sản phẩm */}
          <Text style={styles.price}>Price: {product.price.toLocaleString()} $</Text>
          {/* Mô tả sản phẩm */}
          <Text style={styles.description}>{product.description}</Text>
          {/* Nút thêm vào giỏ hàng */}
          <Button
            // style={styles.cartButton}
            title="Thêm vào giỏ hàng"
            onPress={() => {
              addToCart(product);
            }}
          />

          {/* Phần bình luận */}
          <Text style={styles.commentsTitle}>Bình luận:</Text>
          <FlatList
            data={comments}
            keyExtractor={(item) => item._id.toString()}
            renderItem={renderComment}
            style={styles.commentsList}
          />

          {/* Ô nhập bình luận */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Viết bình luận..."
              value={commentText}
              onChangeText={setCommentText}
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAddComment}>
              <Text style={styles.addButtonText}>Gửi</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  price: {
    fontSize: 20,
    color: 'red',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: 'center',
  },
  commentsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    alignSelf: 'flex-start',
    color:"green"
  },
  commentsList: {
    width: '100%',
    marginVertical: 10,
  },
  comment: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  commentText: {
    fontSize: 14,
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 8,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingBottom: 20, // Để đảm bảo không bị cắt nội dung cuối
  },
});

export default ProductDetailScreen;
