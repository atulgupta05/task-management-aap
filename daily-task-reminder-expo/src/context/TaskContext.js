
import React,{createContext,useEffect,useState} from "react";
import api from "../services/api";

export const TaskContext=createContext();

export const TaskProvider=({children})=>{
 const [tasks,setTasks]=useState([]);

 const load=async()=>{
  const res=await api.get("/tasks");
  setTasks(res.data);
 };

 const add=async(t)=>{
  const res=await api.post("/tasks",t);
  setTasks(p=>[...p,res.data]);
 };

 const toggle=async(task)=>{
  const res=await api.put("/tasks/"+task._id,{isCompleted:!task.isCompleted});
  setTasks(p=>p.map(t=>t._id===task._id?res.data:t));
 };

 const remove=async(id)=>{
  await api.delete("/tasks/"+id);
  setTasks(p=>p.filter(t=>t._id!==id));
 };

 useEffect(()=>{load();},[]);

 return(
  <TaskContext.Provider value={{tasks,add,toggle,remove}}>
   {children}
  </TaskContext.Provider>
 );
};
