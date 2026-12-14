export class Item{
        /** The x coordinate of the item */
        protected x: number;
        /** The y coordinate of the item */
        protected y: number;
        /** The name of the item */
        protected name: string;
        /** Check if the item is currently being dragged */
        protected dragging: boolean;

        /**
         * Creates the item object
         * @param x The x coordinate of the item
         * @param y The y coordinate of the item
         * @param name The name of the item
         */
        protected constructor(x: number, y: number, name: string){
                this.x = x;
                this.y = y;
                this.name = name;
        }

        /**
         * Updates the position of the object when it is dragged
         * @param x The x coordinate of where the item is dragged
         * @param y The y coordinate of where the item is dragged
         */
        public drag(x: number, y: number): void{
                this.dragging = true;
                this.x = x;
                this.y = y;
        }
}