import { Food } from "./Food.js";
import type { Sprite } from "../graphics/Sprite.js";
import type { Render2DData } from "../graphics/Render2DData.js";

/**
 * Represents a Food Entity that can be cooked by Smoke.
 */
export class Steak extends Food {
        private static readonly MAX_COOK_HP: number = 180;
        private static readonly COOK_HP_PER_STAGE: number = 20;
        private static readonly EMIT_INTERVAL: number = 5;
        private cookHp: number;
        private sprites: Sprite[];
        private emitTimer: number;
        private exposed: boolean;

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
                this.emitTimer = 0;
                this.exposed = false;
        }

        /**
         * Updates cooking progression and visual particle emission.
         */
        public update(): void {
                if (this.exposed){
                        this.emitTimer++;

                        if (this.emitTimer >= Steak.EMIT_INTERVAL){
                                this.emitCookingParticle();
                                this.emitTimer = 0;
                        }
                }
                else{
                        this.emitTimer = 0;
                }

                this.exposed = false;
        }

        /**
         * Handles interactions with other simulation objects.
         * @param o the object Steak interacts with.
         */
        public interact(o: object): void {
                if ("canCookFood" in o && o.canCookFood == true){
                        if (this.cookHp < Steak.MAX_COOK_HP){
                                this.increaseCookHp();
                                this.exposed = true;
                        }
                }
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

        /**
         * Requests a CookingParticle from ParticleManager.
         */
        private emitCookingParticle(): void {
                // TODO: Request a CookingParticle from ParticleManager.
                // TODO: Pass Steak's current position and cooking stage.
        }
}