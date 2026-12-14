import { Food } from "./Food.js";
import type { Sprite } from "../graphics/Sprite.js";
import type { Render2DData } from "../graphics/Render2DData.js";

/**
 * Represents a Food Entity that can be cooked by Smoke.
 */
export class Steak extends Food {
        private cookHp: number;
        private sprites: Sprite[];

        /**
         * Creates a Steak at the specified world coordinates.
         * @param worldX the initial horizontal world position.
         * @param worldY the initial vertical world position.
         * @param sprites the nine cooking-stage sprites.
         */
        constructor(worldX: number, worldY: number, sprites: Sprite[]) {
                super(worldX, worldY);

                this.cookHp = 0;
                this.sprites = [...sprites];
        }

        /**
         * Updates cooking progression and visual particle emission.
         */
        public update(): void {
                // TODO: Update cooking progression.
                // TODO: Emit CookingParticles while cooking.
        }

        /**
         * Handles interactions with other simulation objects.
         * @param o the object Steak interacts with.
         */
        public interact(o: object): void {
                // TODO: Handle interactions with compatible SmokeParticles.
        }

        /**
         * Provides the rendering information for Steak.
         * @returns The data required to render Steak.
         */
        public getRenderData(): Render2DData {
                // TODO: Select the appropriate cooking-stage sprite.
                // TODO: Convert world coordinates to screen coordinates.
                console.error("getRenderData() not implemented");
        }
}