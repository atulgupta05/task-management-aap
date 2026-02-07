
import React,{useContext,useState} from "react";
import {View,TextInput,Button,Text} from "react-native";
import {AuthContext} from "../context/AuthContext";

export default ({navigation})=>{
 const {login}=useContext(AuthContext);
 const [email,setE]=useState("");
 const [password,setP]=useState("");
 return(
  <View>
   <TextInput placeholder="Email" onChangeText={setE}/>
   <TextInput placeholder="Password" secureTextEntry onChangeText={setP}/>
   <Button title="Login" onPress={()=>login(email,password)}/>
   <Text onPress={()=>navigation.navigate("Register")}>Register</Text>
  </View>
 );
};
