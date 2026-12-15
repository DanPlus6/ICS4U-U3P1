import { Food } from "./Food.js";
import type { Sprite } from "../graphics/Sprite.js";
import { Render2DData } from "../graphics/Render2DData.js";


type CookingSprites = [
        Sprite, Sprite, Sprite,
        Sprite, Sprite, Sprite,
        Sprite, Sprite, Sprite
];

/**
 * Represents a Food Entity that can be cooked by Smoke.
 */
export class Steak extends Food {
        private static readonly MAX_COOK_HP: number = 180;
        private static readonly COOK_HP_PER_STAGE: number = 20;
        private static readonly EMIT_INTERVAL: number = 5;
        private cookHp: number;
        private sprites: CookingSprites;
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
                this.sprites = [...sprites] as CookingSprites;
                this.emitTimer = 0;
                this.exposed = false;
        }

        /**
         * Updates cooking progression and visual particle emission.
         */
        public override update(): void {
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
        public override interact(o: object): void {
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
        public override getRenderData(): Render2DData {
                const sprite: Sprite = this.sprites[this.getCookingStage()] ?? this.sprites[0];

                // TODO: Convert world coordinates to screen coordinates using Canvas.
                // TODO: Apply viewport-relative rendering dimensions.

                return new Render2DData(this.worldX, this.worldY, 0, sprite);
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