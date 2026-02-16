
import type { User } from "../../types/Types";
import { login } from "../../services/UserService";
import { getProducts } from "../../services/ProductService";
import { getAdmin } from "../../services/AdminService";
import { useState } from "react";

const LoginForm = () => {

    const[message, setMessage]= useState<string>("");

    //Eventhandler för att hantera en inloggning
    const handleLogin = () =>{
        const user:User = {username: "Lisa", password: "Test1234"};

        login(user)
        .then (ret => {
            const text = ret? "Du är inloggad": "Felaktig inloggning";
            setMessage(text);
        })

    }

    const handleProducts = () => {

        //Vi hämtar produkterna. Kräver att man är inloggad för att det skall funka
        getProducts()
        .then (products => {
            alert(JSON.stringify(products))
        });
    }

    const handleAdmin = () => {
        //Testar att användaren har admin funktionalitet
        getAdmin()
        .then(text => {
            setMessage(text);
        })
    }


    return (<>
    
        <button onClick={handleLogin}>Logga in</button>
        <button onClick={handleProducts}>Hämta produkter</button>
        <button onClick={handleAdmin}>Testa admin</button>
        <p>{message}</p>
    
    </>);

}

export default LoginForm;