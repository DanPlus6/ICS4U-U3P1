import { RenderableEntity } from "./RenderableEntity";

export class EParticle extends RenderableEntity{
        public static readonly RENDER_WIDTH = 1/100;
        public static readonly RENDER_HEIGHT = 1/100;
        private images: [HTMLImageElement, ...HTMLImageElement[]];

        constructor(x: number, y: number, life: number, speed: number, zIdx: number, sprites: [HTMLImageElement, ...HTMLImageElement[]]){
                super(x, y, life, speed, EParticle.RENDER_WIDTH, EParticle.RENDER_HEIGHT, zIdx);
                this.images = sprites;
                this._vy = speed;
        }
        /** Get if the Enchant Particle can Enchant Tools */
        public get canEnchant(): boolean{
                return true;
        }
        public override get image(): HTMLImageElement {
                return this.images[0];
        }
        public override update(): void {
                this.updateMotion();
                this.decreaseLife();
                if (this.isExpired()){
                        this.deactivate();
                }
        }
        public override interact(o: object): void {
                console.error(`This particle does not interact`);
        }

}