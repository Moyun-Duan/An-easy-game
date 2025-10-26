// Lobby 类 - 大堂

import { Room } from './Room';

export class Lobby extends Room {
    specialFeature: string;
    
    constructor(name: string = "Lobby", specialFeature: string = "The only way to enter or exit the building") {
        super(name);
        this.specialFeature = specialFeature;
    }
    
    info(): void {
        console.log(`Welcome to ${this.name}. There are ${Object.keys(this.exits).length} exits: ${Object.keys(this.exits).join(", ")}. ${this.specialFeature}`);
    }
}
