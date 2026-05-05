import axios from "axios"
import { jwtDecode } from "jwt-decode";

export function SetToken (token:string){
    localStorage.setItem("store_token",token)
}
export function GetDecoded() {
  const token = localStorage.getItem("store_token");

  if (!token) return null;

  return jwtDecode(token);
}

export const ApiAIJOB=import.meta.env.VITE_API


export const MyAxios= axios.create({
    baseURL:ApiAIJOB
})

export function GetToken(){
    return localStorage.getItem("store_token")
}



MyAxios.interceptors.request.use(
    (config)=>{
        const token=GetToken()
        if(token){
            config.headers["Authorization"]= `Bearer ${token}`
        }
        return config
    },
    (error)=>Promise.reject(error)
)