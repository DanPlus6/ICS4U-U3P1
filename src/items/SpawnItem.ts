import { Item } from "./Item.js";

export abstract class SpawnItem extends Item{

    constructor(x: number, y: number, width: number, height: number, rotAngle: number, r: number, g: number, b: number, a: number, src: string, zIdx: number){
            super(x, y, width, height, rotAngle, r, g, b, a, src, zIdx);
            this.ogX = x;
            this.ogY = y;
    }
    /** Updates when the item is dropped */
    public drop(){
            this.spawn(this.x, this.y);    
            super.release();
            this.dragging = false;
    }
    abstract spawn(x: number, y: number): void;
}