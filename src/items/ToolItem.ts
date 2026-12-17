import type { Updateable } from "../core/Updateable.js";
import type { Collideable } from "../entities/Collideable.js";
import { Item } from "./Item.js";

/** Class for Tools that are on the view layer */
export abstract class ToolItem extends Item implements Updateable{
        /** The width of the Tool */
        width: number;
        /** The height of the Tool */
        height: number;
        /** If the Tool is colliding */
        colliding: boolean;
        /** If the Tool is enchanted */
        protected enchanted: boolean
        /** If the item is being held */
        protected held: boolean;
        /** If the item is over the canvas */
        protected overCanvas: boolean;
        /**
         * Creates the ToolItem object
         * @param x The x coordinate of the item
         * @param y The y coordinate of the item
         * @param width The width of the item
         * @param height The height of the item
         * @param rotAngle The rotationAngle of the item
         * @param R The RGBA red value
         * @param G The RGBA green value
         * @param B The RGBA blue value
         * @param A The RGBA opacity value
         * @param src The Sprite image file
         * @param zIdx The rendering priority
         */
        constructor(x: number, y: number, width: number, height: number, rotAngle: number, R: number, G: number, B: number, A: number, src: string, zIdx: number = 15) {
                super(x, y, width, height, rotAngle, R, G, B, A, src, zIdx);
                this.ogX = x;
                this.ogY = y;
                this.x = x;
                this.y = y;
                this.width = width;
                this.height = height;
        }
        /** Check if the ToolItem is colliding with another object */
        public checkCollison(obj: Collideable): void {
                /** Check if the Tool is inside another object */
                if (this.x >= obj.x && this.x <= obj.x + obj.width && this.y >= obj.y && this.y <= obj.y + obj.height){
                        this.colliding = true;
                }
                else {
                        this.colliding = false;
                }
        }
        /** Get the bounding box for the ToolItem */
        getBounds(): number[] {
                let hitbox: number[] = [this.x, this.y, this.x + this.width, this.y + this.height];
                return hitbox;
        }

        /**
         * Updates when the item is released
         */
        override release(): void{
                super.release();
                this.held = false;
        }

        abstract update(): void;
}