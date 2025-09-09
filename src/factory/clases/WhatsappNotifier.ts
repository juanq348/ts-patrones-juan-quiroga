import type { INotifier } from "../interfaces/INotifier";

export class WhatsappNotifier implements INotifier{
    send(to: string, message:string):void{
        if(!/^\+\d{10,14}$/.test(to)){
            throw new Error("Número WhatsApp inválido (usa formato +###########")
        }
        console.log(`[WhatsApp] A: ${to} - ${message}`);
    }
}