import type { Render2DData } from "./Render2DData.js";
import type { Renderable } from "./Renderable.js";
import type { Sprite } from "./Sprite.js";
import { Vec2 } from "../utils/Vec2.js";

export abstract class Particle implements Renderable{
        protected life: number;
        protected alpha: number;
        protected sprites: [Sprite, ...Sprite[]];
        protected position: Vec2;

        constructor(position: Vec2, life: number, sprites: Sprite[]){
                this.position = new Vec2(position.x, position.y);
                this.life= life;
                this.alpha= 1;
                this.sprites = [...sprites] as [Sprite, ...Sprite[]];
        }

        public abstract update(): void;
        public abstract getRenderData(): Render2DData;

        /**
         * Decreases the remaining lifetime by one tick.
         */
        protected decreaseLife(): void {
                if (this.life > 0) this.life--;
        }
}