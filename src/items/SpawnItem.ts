import { Item } from "./Item.js";

export abstract class SpawnItem extends Item{
    /** Updates when the item is dropped */
    public drop(x, y){
        this.dragging = false;
        this.spawn(x,y);    
    }
    abstract spawn(x,y): void;
}