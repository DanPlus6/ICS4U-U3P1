import type { Vec2 } from "../utils/Vec2.js";
import { Particle } from "./Particle.js";
import { Render2DData } from "./Render2DData.js";
import type { Sprite } from "./Sprite.js";

export class CookingParticle extends Particle {
        private cookingStage: number;

        /**
         * Creates a CookingParticle.
         * @param position the initial world position.
         * @param life the remaining lifetime in simulation ticks.
         * @param sprites the available cooking particle sprites.
         * @param cookingStage the Steak cooking stage when emitted.
         */
        constructor(position: Vec2, life: number, sprites: [Sprite, ...Sprite[]], cookingStage: number){
                super(position, life, sprites);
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
         * @returns The data required to render this particle.
         */
        public override getRenderData(): Render2DData {
                const sprite: Sprite | undefined = this.sprites[this.cookingStage] ?? this.sprites[0];

                // TODO: Convert world coordinates to screen coordinates.
                
                console.error("getRenderData() temporarily uses world coordinates.");

                return new Render2DData(this.position.x, this.position.y, 0, sprite);
        }
}