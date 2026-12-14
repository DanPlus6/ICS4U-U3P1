import type { Point } from "../geometry/Point.js";

// contract for collideable game objects
export interface Collideable{
    /** The xy coordinate of the object */
    xy: Point;
    /** The object's width */
    width: number;
    /** The object's height */
    height: number;
    /** Value for if the object is collding currently */
    colliding: boolean;
    /** Check if the current object is colliding with another object */
    checkCollison(obj: Collideable): void;
}
