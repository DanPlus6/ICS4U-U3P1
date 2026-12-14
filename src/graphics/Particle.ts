import type { Render2DData } from "./Render2DData.js";
import type { Renderable } from "./Renderable.js";
import type { Sprite } from "./Sprite.js";

export abstract class Particle implements Renderable{
        protected life: number;
        protected alpha: number;
        protected sprites: Sprite[];

        constructor(life: number, sprites: Sprite[]){
                this.life= life;
                this.alpha= 1;
                this.sprites = [...sprites];
        }

        public abstract update(): void;
        public abstract getRenderData(): Render2DData;

}