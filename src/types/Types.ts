export interface User{
    username:string;
    password:string;
}

export interface Product{
    productid:number;
    productname:string;
}

//Denna typ används för inloggningen och för att ta emot en JWT när den skickas tillbaka från web api:et
export interface JWT{
    token:string;
}

//Returtyp från admin endpoint
export interface Message{
    message:string;
}