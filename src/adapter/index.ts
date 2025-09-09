import { SimpleHttpClient } from "./clases/SimpleHttpClient";
import { AxiosAdapter } from "./clases/AxiosAdapter";
import { FetchAdapter } from "./clases/FetchAdapter";

type Todo = {userId : number; id : number; title : string; completed : boolean};

export async function runAdapter(): Promise<void>{
    console.log("\nADAPTER: Fetch <-> Axios")
    const cliente = new SimpleHttpClient(new FetchAdapter());

    const url = "https://jsonplaceholder.typicode.com/todos/1";
    const fetch = await cliente.get<Todo>(url);
    console.log("Con fetch:", fetch);

    cliente.setAdapter(new AxiosAdapter());
    const axios = await cliente.get<Todo>(url);
    console.log("Con axios:", axios);
}