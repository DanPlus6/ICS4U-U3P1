import { Item } from "./Item.ts";

export class ToolItem extends Item{
        /** The original x coordinate */
        protected ogX: number;
        /** The original y coordinate */
        protected ogY: number;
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
        public constructor(x: number, y: number, name: string) {
                super(x, y, name);
                this.ogX = x;
                this.ogY = y;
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
}