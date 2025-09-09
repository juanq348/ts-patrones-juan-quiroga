import type { IHttpClient } from "../interfaces/IHttpClient";

export class SimpleHttpClient {
    constructor(private adapter : IHttpClient){}

    setAdapter(adapter : IHttpClient){
        this.adapter = adapter;
    }

    get<T>(url : string): Promise <T>{
        return this.adapter.get<T>(url);
    }
}