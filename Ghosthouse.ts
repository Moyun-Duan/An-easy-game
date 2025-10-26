// Ghosthouse 类 - 鬼屋

import { Room } from './Room';

export class Ghosthouse extends Room {
    specialFeature: string;
    
    constructor(name: string = "Ghosthouse", specialFeature: string = "Your weapon will be stolen by ghost") {
        super(name);
        this.specialFeature = specialFeature;
    }
    
    info(): void {
        console.log(`Welcome to ${this.name}. There are ${Object.keys(this.exits).length} exits: ${Object.keys(this.exits).join(", ")}. ${this.specialFeature}`);
    }
}
