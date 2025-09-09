export interface IConexionDB{
    readonly host : string;
    readonly port : number;
    readonly usuario : string;

    isConnected() : boolean;
    connect() : void;
    disconnect() : void;
}