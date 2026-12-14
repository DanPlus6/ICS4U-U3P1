import { Food } from "./Food.js";
import type { Sprite } from "../graphics/Sprite.js";
import type { Render2DData } from "../graphics/Render2DData.js";

/**
 * Represents a Food Entity that can be cooked by Smoke.
 */
export class Steak extends Food {
        private static readonly MAX_COOK_HP: number = 180;
        private static readonly COOK_HP_PER_STAGE: number = 20;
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
                if ("canCookFood" in o && o.canCookFood == true) this.increaseCookHp();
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

        /**
         * Determines the current cooking stage.
         * @returns The cooking sprite index (0-8).
         */
        private getCookingStage(): number {
            return Math.min(Math.floor(this.cookHp / Steak.COOK_HP_PER_STAGE), 8);
        }

        /**
         * Increases cooking exposure without exceeding the maximum.
         */
        private increaseCookHp(): void {
                if (this.cookHp < Steak.MAX_COOK_HP) this.cookHp++;
        }
}