import { Particle } from "./Particle.js";
import type { Sprite } from "./Sprite.js";

/** Represents a visual-only particle emitted by cooking Food. */
export class CookingParticle extends Particle {
        private static readonly RENDER_WIDTH: number = 1 / 100;
        private static readonly RENDER_HEIGHT: number = 1 / 100;

        private cookingStage: number;

        /**
         * Creates a CookingParticle.
         * @param x initial render-layer x coordinate.
         * @param y initial render-layer y coordinate.
         * @param life remaining lifetime in simulation ticks.
         * @param sprites available cooking particle sprites.
         * @param cookingStage Steak's cooking stage when emitted.
         */
        constructor(x: number, y: number, life: number, sprites: [Sprite, ...Sprite[]], cookingStage: number, zIdx: number = 0){
                super(x, y, life, sprites, CookingParticle.RENDER_WIDTH, CookingParticle.RENDER_HEIGHT, zIdx);

                if (cookingStage < 0 || cookingStage >= this.sprites.length){
                        console.error("Invalid CookingParticle stage.");
                        this.cookingStage = 0;
                }
                else{
                        this.cookingStage = cookingStage;
                }
        }

        /** Updates the visual particle. */
        public override update(): void {
                this.decreaseLife();
        }

        /** Provides the rendering information for this particle. */
        public override get sprite(): Sprite {
                return this.sprites[this.cookingStage] ?? this.sprites[0];
        }
}