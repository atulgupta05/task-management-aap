
import React,{useEffect,useState} from "react";
import {View,Text,FlatList} from "react-native";
import api from "../services/api";

export default ()=>{
 const [data,setData]=useState([]);
 useEffect(()=>{
  api.get("/admin/progress").then(r=>setData(r.data));
 },[]);
 return(
  <View>
   <FlatList data={data} keyExtractor={i=>i.userId}
    renderItem={({item})=>(
     <Text>{item.name} - {item.percent}%</Text>
    )}/>
  </View>
 );
};
