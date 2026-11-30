import {useContext} from "react";
import {Navigate} from "react-router-dom";
import {AuthContext} from "./context/AuthContext";

export default function protectedRoute({children,allowedRoles}){
      const auth = useContext(AuthContext);

      if(!auth.token){

          return <Navigate to="/login" replace/>

          }

      if(allowedRoles && !allowedRoles.includes(auth.role)){
             return <Navigate to="/" replace />
          }

      return children;
    }