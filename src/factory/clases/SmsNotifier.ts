import type { INotifier } from "../interfaces/INotifier";

export class SmsNotifier implements INotifier{
    send(to: string, message: string) : void{
        if(!/^\+\d{10,14}$/.test(to)){
            throw new Error("Número SMS invalido (usa formato +###########");
        }
        console.log(`[SMS] A: ${to} - ${message}`);
    }
}