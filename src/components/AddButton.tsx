import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { vs } from 'react-native-size-matters';

const AddButton = ({onpress}:any) => {
  return (
    <TouchableOpacity style={styles.conatiner} onPress={onpress}>
      <FontAwesome6 name="add" size={24} color="white" />
    </TouchableOpacity>
  )
}

export default AddButton

const styles = StyleSheet.create({
    conatiner:{
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor:"blue",
        alignItems:"center",
        justifyContent:"center",
        alignSelf:"center",
        marginVertical: vs(10),
    },
})