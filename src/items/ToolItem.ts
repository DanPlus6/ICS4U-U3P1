import type { Updateable } from "../core/Updateable.js";
import type { Collideable } from "../entities/Collideable.js";
import { Item } from "./Item.js";

//Create a ToolItem class
export abstract class ToolItem extends Item implements Collideable, Updateable{
        /** The original x coordinate */
        protected ogX: number;
        /** The original y coordinate */
        protected ogY: number;
        x: number;
        y: number;
        width: number;
        height: number;
        colliding: boolean;
        /** If the item is being held */
        protected held: boolean;
        /** If the item is over the canvas */
        protected overCanvas: boolean;
        /**
         * Creates the ToolItem object
         * @param x The x coordinate of the item
         * @param y The y coordinate of the item
         * @param name The name of the item
         */
        public constructor(x: number, y: number) {
                super()
                this.ogX = x;
                this.ogY = y;
        }
        checkCollison(obj: Collideable): void {
                if (this.x >= obj.x && this.x <= obj.x + obj.width && this.y >= obj.y && this.y <= obj.y + obj.height){
                        this.colliding = true;
                }
                else {
                        this.colliding = false;
                }
        }
        getBounds(): number[] {
                let hitbox: number[] = [this.x, this.y, this.x + this.width, this.y + this.height];
                return hitbox;
        }

        /**
         * Updates when the item is released
         */
        public release(): void{
            this.held = false;
            this.dragging = false;
            this.x = this.ogX;
            this.y = this.ogY;
        }

        abstract update(): void;
}