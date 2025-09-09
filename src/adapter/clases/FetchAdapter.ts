import type { IHttpClient } from "../interfaces/IHttpClient";

export class FetchAdapter implements IHttpClient{
    async get<T>(url : string) : Promise<T> {
        const res = await fetch(url);
        if(!res.ok) throw new Error(`HTTP ${res.status}`);
        return(await res.json()) as T;
    }
}