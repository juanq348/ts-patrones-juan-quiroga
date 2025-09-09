import { Professor } from "./clases/Professor";
import { Student } from "./clases/Student";

export async function runObserver() : Promise<void>{
    console.log("OBSERVER: Profesor -> Alumnos");
    const profesor = new Professor();
    const juanq = new Student("Juan Q");
    const gaston = new Student("Gaston");

    profesor.subscribe(juanq);
    profesor.subscribe(gaston);

    profesor.publish("TP1: Algoritmos - entrega viernes 18:00.");
    profesor.unsubscribe(gaston);
    profesor.publish("TP2: Patrones - entrega martes 18:00.");
}