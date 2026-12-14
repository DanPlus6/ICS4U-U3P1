// contract for collideable game objects
export interface Collideable{
        /** Check if the current object is colliding with another object */
        checkCollison(obj: Collideable): void;
        /** Gets the hitboxes of the objects */
        getBounds(): void;
}
