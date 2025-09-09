import { ConexionDB } from "./clases/ConexionDB";

export function runSingleton():void{
    console.log("\nSINGLETON: ConexiónDB de inventario");
    const db1 = ConexionDB.getInstance();
    db1.connect();
    const db2 = ConexionDB.getInstance();
    db2.connect();
    db1.disconnect();
    db2.disconnect();
}