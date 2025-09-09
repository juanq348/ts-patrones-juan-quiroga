import type { IConexionDB } from "../interfaces/IConexionDB";

export class ConexionDB implements IConexionDB {
    private static instance : ConexionDB | null = null;

    private connected = false;

    private constructor(
        public readonly host : string,
        public readonly port : number,
        public readonly usuario : string
    ){}

    static getInstance():ConexionDB {
        if(!this.instance){
            this.instance = new ConexionDB("localhost", 5432, "inventario_user");
        }
        return this.instance;
    }

    isConnected(): boolean {
        return this.connected;
    }

    connect(): void {
        if(this.connected){
            console.log("DB ya está conectada (Singleton).");
            return;
        }
        console.log(`Conectado a DB -> ${this.usuario}@${this.host}:${this.port}`);
        this.connected = true;
    }

    disconnect(): void {
        if(!this.connected){
            console.log("DB ya está desconectada.")
            return;
        }
        console.log("Desconectado de la BD");
        this.connected = false;
    }
}