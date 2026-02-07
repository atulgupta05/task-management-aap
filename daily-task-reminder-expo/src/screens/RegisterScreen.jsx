
import React,{useState} from "react";
import {View,TextInput,Button} from "react-native";
import api from "../services/api";

export default ({navigation})=>{
 const [name,setN]=useState("");
 const [email,setE]=useState("");
 const [password,setP]=useState("");
 return(
  <View>
   <TextInput placeholder="Name" onChangeText={setN}/>
   <TextInput placeholder="Email" onChangeText={setE}/>
   <TextInput placeholder="Password" secureTextEntry onChangeText={setP}/>
   <Button title="Register" onPress={async()=>{
    await api.post("/auth/register",{name,email,password});
    navigation.navigate("Login");
   }}/>
  </View>
 );
};
