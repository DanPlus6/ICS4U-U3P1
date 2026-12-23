import { Item } from "./Item.js";

/** The class for all items that spawn objects */
export abstract class SpawnItem extends Item{
        /**
         * Creates the SpawnItem
         * @param x The x coordinate
         * @param y The y coordinate
         * @param width The width of the "view" Item
         * @param height The height of the "view" Item
         * @param rotAngle The rotation angle of the "view" Item
         * @param r The RGBA Red value
         * @param g The RGBA Green value
         * @param b The RGBA Blue value
         * @param a The RGBA Transparency value
         * @param src The src of the image
         * @param zIdx The rendering priority
         * 
         */
        constructor(x: number, y: number, width: number, height: number, rotAngle: number = 0, r: number, g: number, b: number, a: number, src: string, zIdx: number = 30){
                super(x, y, width, height, rotAngle, r, g, b, a, src, zIdx);
                this.ogX = x;
                this.ogY = y;
        }
        /** Updates when the item is dropped */
        public drop(){
                this.spawn();    
                super.release();
                this.dragging = false;
        }
        /** Spawns the Object */
        abstract spawn(): void;
}