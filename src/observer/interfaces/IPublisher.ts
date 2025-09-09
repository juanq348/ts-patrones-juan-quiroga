import type { ISubscriber } from "./ISubscriber";

export interface IPublisher<T>{
    subscribe(sub: ISubscriber<T>) : void;
    unsubscribe(sub: ISubscriber<T>) : void;
    publish(event : T) : void;
}