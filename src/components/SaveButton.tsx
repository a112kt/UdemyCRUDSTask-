import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const SaveButton = ({onPress}:any) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.text}>Save</Text>
    </TouchableOpacity>
  )
}

export default SaveButton

const styles = StyleSheet.create({
    container:{
        width:"100%",
        height:50,
        backgroundColor:"#2196F3",
        borderRadius: 20,
        alignItems:"center",
        justifyContent:"center",
        marginTop: 20,
    },
    text:{
        fontSize:20,
        color:"white",
        fontWeight:"bold",
    }
})