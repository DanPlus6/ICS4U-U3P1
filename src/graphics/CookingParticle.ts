import { Particle } from "./Particle.js";
import type { Sprite } from "./Sprite.js";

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

                this.cookingStage = cookingStage;
        }

        /**
         * Updates the visual particle.
         */
        public override update(): void {
                this.decreaseLife();
        }

        /**
         * Provides the rendering information for this particle.
         */
        public override render(): void {
                const sprite: Sprite = this.sprites[this.cookingStage] ?? this.sprites[0];

                // TODO: Draw sprite using render-layer attributes.
                // TODO: Apply particle alpha.
        }
}