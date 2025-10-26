// Garden 类 - 花园

import { Room } from './Room';

export class Garden extends Room {
    specialFeature: string;
    private hasWeapon: boolean = true; // Garden initially has a weapon
    
    constructor(name: string = "Garden", specialFeature: string = "A place where you can get weapon to fight with monster") {
        super(name);
        this.specialFeature = specialFeature;
    }
    
    info(): void {
        console.log(`Welcome to ${this.name}. There are ${Object.keys(this.exits).length} exits: ${Object.keys(this.exits).join(", ")}. ${this.specialFeature}`);
    }
    
    // Check if weapon is available in the garden
    canGetWeapon(): boolean {
        return this.hasWeapon;
    }
    
    // Take the weapon from the garden
    takeWeapon(): void {
        this.hasWeapon = false;
    }
}
