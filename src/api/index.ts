import axios from "axios";
import { Alert } from "react-native";

const url ='https://698504376964f10bf2522d7b.mockapi.io/book';

// Get All Posts
export const getPosts = async({onSuccess,onError}:any)=>{
    try{
        const response = await axios.get(url);
        onSuccess(response.data);
    }catch(error){
        onError(error);

    }
}

// Delete Post
export const deletePost = async({id,onSuccess,onError}:any)=>{
    const Response = await axios.delete(`${url}/${id}`);
    try{
        onSuccess(Response.data);
        Alert.alert("Post Deleted");
    
    }catch(error){
        onError(error);
    }
}

// Add post
export const addPost = async({onSuccess,onError,body}:any)=>{
    try{
        const response = await axios.post(url,body)
        onSuccess(response.data);
        Alert.alert("Post Added");
    }catch(error){
        onError(error);
        console.log("Error adding post:", error);
    }
}

// Update Post
export const UpdatePost = async({id,onSuccess,onError,body}:any)=>{
    try{
        const response = await axios.put(`${url}/${id}`,body);
        onSuccess(response.data);
        Alert.alert("Post Updated");
    }catch(error){
        onError(error);
        console.log("Error updating post:", error);
    }
}