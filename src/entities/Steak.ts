import { Food } from "./Food.js";
import type { Sprite } from "../graphics/Sprite.js";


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
        private static readonly RENDER_WIDTH: number = 1 / 20;
        private static readonly RENDER_HEIGHT: number = 1 / 30;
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
        constructor(worldX: number, worldY: number, speed: number, sprites: [Sprite, ...Sprite[]], zIdx: number) {
                super(worldX, worldY, speed, Steak.RENDER_WIDTH, Steak.RENDER_HEIGHT, zIdx);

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
         */
        public override render(): void {
                const sprite: Sprite = this.sprites[this.getCookingStage()] ?? this.sprites[0];

                // TODO: Draw sprite using render-layer coords and dims.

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