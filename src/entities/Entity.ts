import type { Render2DData } from "../graphics/Render2DData.js";
import type { Renderable } from "../graphics/Renderable.js";

export abstract class Entity implements Renderable{
        protected worldX: number;
        protected worldY: number;

        protected active: boolean;
        protected dragging: boolean;


        /**
         * Creates an Entity at the specified world coordinates.
         * @param worldX the initial horizontal world position.
         * @param worldY the intiial vertical world position.
         */
        constructor(worldX: number, worldY: number){
                this.worldX = worldX;
                this.worldY = worldY;

                this.active = true;
                this.dragging = false;
        }

        public abstract update(): void;
        public abstract interact(o: object): void;

        /**
         * Updates the Entity's position while it is being dragged.
         */
        public drag(x: number, y: number): void{
                this.worldX = x;
                this.worldY = y;
                this.dragging = true;
        }

        /**
         * Ends the Entity's dragging state.
         */
        public drop(): void {
                this.dragging = false;
        }

        /**
         * Resets shared Entity state for reuse.
         */
        public reset(): void {
                this.active = false;
                this.dragging = false;
        }

        public abstract getRenderData(): Render2DData;
}