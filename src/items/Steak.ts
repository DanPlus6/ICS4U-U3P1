import { Food } from "../entities/Food.js";
import type { Sprite } from "../graphics/Sprite.js";

export class Steak extends Food {
    private cookHp: number;
    private exposure: number;
    private cooked: boolean;
    private stage: number;
    private sprites: Sprite[];

    constructor (worldX: number, worldY: number, cookHp: number, exposure: number, cooked: boolean, stage: number, sprites: Sprite[]){
        super(worldX, worldY);
        this.cookHp = cookHp;
        this.exposure = exposure;
        this.cooked = cooked;
        this.stage = stage;
        this.sprites = sprites;
    }

    public addExposure(n : number): void {

    }

    public interact(o: object): void{

    }

    public update(): void{

    }

}