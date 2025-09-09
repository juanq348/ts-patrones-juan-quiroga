import type { ISubscriber } from "../interfaces/ISubscriber";

export class Student implements ISubscriber<string>{
    constructor(public name : string){}
    update(event : string) : void{
        console.log(`[Alumno ${this.name}] || Nueva notificación: ${event}`);
    }
}