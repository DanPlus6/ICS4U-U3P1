/** properties to construct GameElement object */
export interface GameElProps {
        // nothing here for now; kept for consistency and further use
}

/** 
 * A GameElement is any element that is part of the game  
 * This refers to almost everything in the game window, for example: visual ui,  
 * clickable elements, hitboxes and invisible barriers, interactable or collideable  
 * entities living in the simualation
 */
export abstract class GameElement {
        /** game element's unique identifier */
        private _id: string;

        /** get game element's unique identifier */
        get id(): string { return this._id; }

        constructor() {
                this._id = window.crypto.randomUUID();
        }
}
