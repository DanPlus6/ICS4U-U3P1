import { Item } from "./Item.js";

export abstract class SpawnItem extends Item {
        /** Updates when the item is dropped */
        public drop(x: number, y: number) {
                this._isDrag = false;
                this.spawn(x, y);
        }
        
        abstract spawn(x: number, y: number): void;
}
