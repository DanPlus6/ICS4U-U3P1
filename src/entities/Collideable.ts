// contract for collideable game objects
export interface Collideable{
        /** The x coordinate of the object */
        x: number;
        /** The y coordinate of the object */
        y: number;
        /** The width of the object */
        width: number;
        /** The height of the object */
        height: number;
        /** Check if the object is colliding currently */
        colliding: boolean;
        /** Check if the current object is colliding with another object */
        checkCollison(obj: Collideable): void;
        /** Gets the hitboxes of the objects 
         * @returns the coordinates of the hitbox in an array (x1, y1, x2, y2)
        */
        getBounds(): number[];
}
