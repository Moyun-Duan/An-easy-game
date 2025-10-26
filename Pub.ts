// Pub 类 - 酒馆

import { Room } from './Room';

export class Pub extends Room {
    specialFeature: string;
    
    constructor(name: string = "Pub", specialFeature: string = "A place with strong drinks that will make you drunk") {
        super(name);
        this.specialFeature = specialFeature;
    }
    
    info(): void {
        console.log(`Welcome to ${this.name}. There are ${Object.keys(this.exits).length} exits: ${Object.keys(this.exits).join(", ")}. ${this.specialFeature}`);
    }
}
