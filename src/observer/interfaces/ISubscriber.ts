export interface ISubscriber<T>{
    update(event: T) : void;
}