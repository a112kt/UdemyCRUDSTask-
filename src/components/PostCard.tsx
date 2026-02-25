import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import { SafeAreaView } from "react-native-safe-area-context";

type PostCardProps = {
  title: string;
  name_of_auther: string;
  cover: string;
  edit?: () => void;
  deleted?: () => void;
  price?: string;
};

const PostCard = ({
  title,
  name_of_auther,
  cover,
  edit,
  deleted,
  price,
}: PostCardProps) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <View style={styles.content}>
          <Image source={{ uri: cover }} style={styles.image} />

          <View style={styles.textContainer}>
            <Text style={styles.title}>title:{title}</Text>
            <Text style={styles.body}>{name_of_auther}</Text>
            <Text style={styles.price}>Price:
                {price}</Text>
          </View>
        </View>

        <View style={styles.iconsContainer}>
          <TouchableOpacity onPress={edit}>
            <AntDesign name="edit" size={24} color="green" />
          </TouchableOpacity>
          <TouchableOpacity onPress={deleted}>
            <Feather name="trash-2" size={24} color="red" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PostCard;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: s(20),
  },
  box: {
    height: "auto",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: "#D8D8D8",
    paddingVertical: vs(10),
    borderRadius: s(20),
    marginVertical: vs(10),
  },
  content: {
    flexDirection: "row",
  },
  textContainer: {
    textAlign: "left",
    marginStart: s(10),
  },
  title: {
    fontSize: s(16),
    fontWeight: "bold",
    textAlign: "center",
    marginTop: vs(5),
    color: "#1654bd",
  },
  body: {
    fontSize: s(14),
    marginStart: s(10),
    marginTop: vs(5),
  },
  iconsContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: s(10),
    gap: s(10),
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: s(10),
    marginLeft: s(10),
  },
  price: {
    fontSize: s(16),
    color: "#bd163d",
    marginStart: s(10),
    marginTop: vs(5),
  },
});
