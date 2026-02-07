
import axios from "axios";
import * as SecureStore from "expo-secure-store";

const api=axios.create({ baseURL:"http://YOUR_IP:5000/api" });

api.interceptors.request.use(async c=>{
 const t=await SecureStore.getItemAsync("token");
 if(t) c.headers.Authorization="Bearer "+t;
 return c;
});

export default api;
