import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'


const Input = ({ value, onChangeText, placeholder }: any) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}   
        placeholder={placeholder}
      />
    </View>
  );
};

export default Input

const styles = StyleSheet.create({
    container:{
        width:"100%",
        height:vs(50),
        backgroundColor:"#d8d8d8a4",
        borderRadius: 20,
        padding: 20,
        marginTop: vs(20),
    },
    input:{
        fontSize:s(20),
        color:"black",

    }


})