import {
  FlatList,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import PostCard from "./src/components/PostCard";
import { useEffect, useState } from "react";
import { getPosts, deletePost, addPost, UpdatePost } from "./src/api";
import AddButton from "./src/components/AddButton";
import { SafeAreaView } from "react-native-safe-area-context";
import Input from "./src/components/Input";
import Fontisto from "@expo/vector-icons/Fontisto";
import SaveButton from "./src/components/SaveButton";

interface Post {
  id: number;
  title: string;
  cover: string;
  name_of_auther: string;
  price: string;
}

export default function App() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [openModal, setOpenModal] = useState(false);

  const [cover, setCover] = useState("");
  const [nameOfAuther, setNameOfAuther] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  // Get All Posts
  const GetAllPost = () => {
    getPosts({
      onSuccess: (data: Post[]) => {
        setPosts(data);
      },
      onError: (error: any) => {
        console.log("Error fetching posts:", error);
      },
    });
  };

  useEffect(() => {
    GetAllPost();
  }, []);

  useEffect(() => {
    if (selectedPost) {
      setCover(selectedPost.cover);
      setNameOfAuther(selectedPost.name_of_auther);
      setTitle(selectedPost.title);
      setPrice(selectedPost.price);
    }
  }, [selectedPost]);

  // Delete Post
  const handleDeletePost = (id: number) => {
    deletePost({
      id,
      onSuccess: () => {
        setPosts((prev) => prev.filter((post) => post.id !== id));
      },
      onError: (error: any) => {
        console.log("Error deleting post:", error);
      },
    });
  };

  const postData = {
    title,
    cover,
    name_of_auther: nameOfAuther,
    price,
  };

  // Add Post
  const handleAddPost = () => {
    addPost({
      body: postData,
      onSuccess: () => {
        GetAllPost();
        closeModal();
      },
      onError: (error: any) => {
        console.log("Error adding post:", error);
      },
    });
  };

  // Update Post
  const handleUpdatePost = () => {
    if (!selectedPost) return;

    UpdatePost({
      id: selectedPost.id,
      body: postData,
      onSuccess: () => {
        GetAllPost();
        closeModal();
      },
      onError: (error: any) => {
        console.log("Error updating post:", error);
      },
    });
  };

  const closeModal = () => {
    setOpenModal(false);
    setSelectedPost(null);
    setTitle("");
    setCover("");
    setNameOfAuther("");
    setPrice("");
  };

  const handleEdit = (item: Post) => {
    setSelectedPost(item);
    setOpenModal(true);
  };

  // search functionality
  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      GetAllPost();
    } else {
      const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(query.toLowerCase())
      );
      setPosts(filteredPosts);
    }
  };

  return (
    <>
      <SafeAreaView style={styles.container}>
        <AddButton onpress={() => setOpenModal(true)} />

          <TextInput
            style={{
              width: "80%",
              height: 50,
              backgroundColor: "#aeeccfa4",
              borderRadius: 20,
              paddingHorizontal: 20,
              marginBottom: 10,
              marginStart: '10%',
            }}
            placeholder="Search by title..."
            onChangeText={handleSearch}
          />

        <FlatList
          data={posts}
          renderItem={({ item }) => (
            <PostCard
              cover={item.cover}
              title={item.title}
              name_of_auther={item.name_of_auther}
              deleted={() => handleDeletePost(item.id)}
              edit={() => handleEdit(item)}
              price={item.price}
            />
          )}
          keyExtractor={(item) => String(item.id)}
        />
      </SafeAreaView>

      <Modal visible={openModal} animationType="slide">
        <SafeAreaView style={styles.modalContainer}>
          <TouchableOpacity style={styles.close} onPress={closeModal}>
            <Fontisto name="close" size={30} color="red" />
          </TouchableOpacity>

          <Input
            value={cover}
            onChangeText={setCover}
            placeholder="Enter The cover of Image"
          />
          <Input
            value={nameOfAuther}
            onChangeText={setNameOfAuther}
            placeholder="Enter The Name of Author"
          />
          <Input
            value={title}
            onChangeText={setTitle}
            placeholder="Enter The Title of Book"
          />
          <Input
            value={price}
            onChangeText={setPrice}
            placeholder="Enter The Price"
          />

          <SaveButton
            onPress={() =>
              selectedPost ? handleUpdatePost() : handleAddPost()
            }
          />
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  close: {
    alignItems: "flex-end",
    padding: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "white",
    padding: 20,
  },
});