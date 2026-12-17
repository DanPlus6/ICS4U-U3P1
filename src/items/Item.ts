import { Sprite } from "../graphics/Sprite.js";
import { getMouseX, getMouseY } from "../control/InputManager.js";

//Creates an item class
export class Item extends Sprite{
        protected ogX: number;
        protected ogY: number;
        protected x: number;
        protected y: number;
        /** Check if the item is currently being dragged */
        protected dragging: boolean;
        /**
         * Updates the position of the object when it is dragged
         * @param x The x coordinate of where the item is dragged
         * @param y The y coordinate of where the item is dragged
         */
        public drag(): void{
                this.dragging = true;
                this.x = getMouseX();
                this.y = getMouseY();
        }
        public release(): void{
                this.dragging = false;
                this.x = this.ogX;
                this.y = this.ogY;
        }
}