import type { IPublisher } from "../interfaces/IPublisher";
import type { ISubscriber } from "../interfaces/ISubscriber";

export class Professor implements IPublisher<string>{
    private subs = new Set<ISubscriber<string>>();
    
    subscribe(sub: ISubscriber<string>):void{
        this.subs.add(sub);
    }

    unsubscribe(sub: ISubscriber<string>): void {
        this.subs.delete(sub);
    }

    publish(event:string):void{
        console.log(`[Profesor] publicó: ${event}.`);
        for(const sub of this.subs) sub.update(event);
    }
}