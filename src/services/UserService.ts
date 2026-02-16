import type { User, JWT } from "../types/Types";
import { setToken, baseUrl } from "../utils/TokenHandler";

export const login = async (user:User) =>{

    const response = await fetch(baseUrl + "login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
    });

    //Om inloggningen gick bra vill vi ta den JWT som skickas tillbaka och lagra i localstorage
    if(response.ok)
    {
        const jwt:JWT = await response.json();
        setToken(jwt.token);
    }

    return response.ok;

}