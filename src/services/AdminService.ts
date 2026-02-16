import { getToken,baseUrl } from "../utils/TokenHandler";
import type { Message } from "../types/Types";

export const getAdmin = async() => {

    const response = await fetch(baseUrl + "admin", {

        headers: {
        method: "GET",
            "Content-Type": "application/json",
            Authorization: "Bearer " + getToken(),
        },
    });

    const value:Message = await response.json();

    return value.message;

}