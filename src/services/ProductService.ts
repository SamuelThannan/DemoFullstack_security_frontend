import { getToken, baseUrl } from "../utils/TokenHandler";

export const getProducts = async () => {

    //Här hämtas en token från localstorage och skickas med i anropet som en header
    const response = await fetch(baseUrl + "product", {

        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + getToken(),
        },
    });

    return await response.json();

}

