import {useState,useEffect} from "react";
import {AuthContext} from"./AuthContext";
import { jwtDecode } from "jwt-decode";

export default function AuthProvider({children}){
    const[token,setToken]=useState(
        localStorage.getItem("token"));

        const [role, setRole] = useState(
            localStorage.getItem("role")

        );

    const login = (token, role)=>{
           localStorage.setItem("token",token);
           localStorage.setItem("role",role);

           setToken(token);
           setRole(role);
        }

    const logout = () => {
               localStorage.removeItem("token");
               localStorage.removeItem("role");

               setToken(null);
               setRole(null);
           };

       useEffect(()=>{
         if(!token) return;

         let timeoutId;

         try{
             const decoded = jwtDecode(token);
             const expiryTime=decoded.exp*1000;
             const remainingTime=expiryTime-Date.now();
             timeoutId=setTimeout(()=>{
                 logout();

                 },remainingTime)


             } catch(error){
                  logout();
                 }

            return ()=>clearTimeout(timeoutId);

           },[token])

     return(
         <AuthContext.Provider value={{
                    token,
                    role,
                    login,
                    logout
             }}
         >
             {children}
         </AuthContext.Provider>

         );

    }