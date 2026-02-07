
import React,{useContext,useState} from "react";
import {View,TextInput,Button} from "react-native";
import {TaskContext} from "../context/TaskContext";

export default ({navigation})=>{
 const {add}=useContext(TaskContext);
 const [title,setT]=useState("");
 return(
  <View>
   <TextInput placeholder="Task title" onChangeText={setT}/>
   <Button title="Save" onPress={async()=>{
    await add({title});
    navigation.goBack();
   }}/>
  </View>
 );
};
