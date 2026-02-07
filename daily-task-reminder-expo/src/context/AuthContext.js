
import React,{createContext,useState} from "react";
import * as SecureStore from "expo-secure-store";
import api from "../services/api";

export const AuthContext=createContext();

export const AuthProvider=({children})=>{
 const [user,setUser]=useState(null);

 const login=async(email,password)=>{
  const res=await api.post("/auth/login",{email,password});
  await SecureStore.setItemAsync("token",res.data.token);
  setUser({role:res.data.role});
 };

 const logout=async()=>{
  await SecureStore.deleteItemAsync("token");
  setUser(null);
 };

 return(
  <AuthContext.Provider value={{user,login,logout}}>
   {children}
  </AuthContext.Provider>
 );
};
