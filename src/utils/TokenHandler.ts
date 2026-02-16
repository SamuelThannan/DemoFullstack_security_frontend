
//Här lägger vi helper funktioner som hanterar hur vår JWT token lagras

//Efter anvädaren har loggat in läggs värdet på JWT i localstorage
export const setToken = (token:string) => {

    localStorage.setItem("accessToken", token);

}

//Hämtar värdet från localstorage när vo skall skapa en ny request
export const getToken = () => {

    const token:string = String(localStorage.getItem("accessToken"));

    return token;
}

export const baseUrl = "http://localhost:5224/api/";