// Kitchen 类 - 厨房

import { Room } from './Room';

export class Kitchen extends Room {
    constructor(name: string = "Kitchen") {
        super(name);
    }
    
    info(): void {
        console.log(`Welcome to ${this.name}. There are ${Object.keys(this.exits).length} exits: ${Object.keys(this.exits).join(", ")}`);
    }
}
