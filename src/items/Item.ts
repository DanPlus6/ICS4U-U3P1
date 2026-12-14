//Creates an item class
export class Item{
        /** The name of the item */
        protected name: string;
        /** Check if the item is currently being dragged */
        protected dragging: boolean;

        /**
         * Creates the item object
         * @param name The name of the item
         */
        protected constructor(name: string){
                this.name = name;
        }

        /**
         * Updates the position of the object when it is dragged
         * @param x The x coordinate of where the item is dragged
         * @param y The y coordinate of where the item is dragged
         */
        public drag(x: number, y: number): void{
                this.dragging = true;
        }
}