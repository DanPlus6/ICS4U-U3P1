//Creates an item class
export class Item{
        /** Check if the item is currently being dragged */
        protected dragging: boolean;
        /**
         * Updates the position of the object when it is dragged
         * @param x The x coordinate of where the item is dragged
         * @param y The y coordinate of where the item is dragged
         */
        public drag(x: number, y: number): void{
                this.dragging = true;
        }
}