import { Sprite } from "../graphics/Sprite.js";
import { getMouseX, getMouseY } from "../control/InputManager.js";

/** Class for all Items */
export class Item extends Sprite{
        /** The original x coord */
        protected ogX: number;
        /** The original y coord */
        protected ogY: number;
        /** The current x coord */
        protected x: number;
        /** The current y coord */
        protected y: number;
        /** Check if the item is currently being dragged */
        protected dragging: boolean;
        /**
         * Updates the position of the object when it is dragged
         */
        public drag(): void{
                this.dragging = true;
                this.x = getMouseX();
                this.y = getMouseY();
        }
        /**
         * Updates the postion so that it returns to the original position
         */
        public release(): void{
                this.dragging = false;
                this.x = this.ogX;
                this.y = this.ogY;
        }
}