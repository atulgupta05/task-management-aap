
import React,{useContext} from "react";
import {View,Text,Button,FlatList,TouchableOpacity} from "react-native";
import {TaskContext} from "../context/TaskContext";

export default ({navigation})=>{
 const {tasks,toggle,remove}=useContext(TaskContext);
 return(
  <View>
   <Button title="Add Task" onPress={()=>navigation.navigate("AddTask")}/>
   <FlatList data={tasks} keyExtractor={i=>i._id}
    renderItem={({item})=>(
     <TouchableOpacity onPress={()=>toggle(item)} onLongPress={()=>remove(item._id)}>
      <Text>{item.title} {item.isCompleted?"✔":""}</Text>
     </TouchableOpacity>
    )}/>
  </View>
 );
};
