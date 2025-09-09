import { NotifierFactory } from "./clases/NotifierFactorty";

export function runFactory():void{
    console.log("\nFACTORY: Crear notificaciones (Email / SMS / WhatsApp");

    const email = NotifierFactory.create("email");
    const sms = NotifierFactory.create("sms");
    const whatsapp = NotifierFactory.create("whatsapp");

    email.send("juanq@gmail.com", "Recordatorio de clase a las 10:00");
    sms.send("+5493700000000", "Tu nota en TP1 ya está disponible");
    whatsapp.send("+5493700000000", "Se reprogramó la clase para mañana 9:00");
}