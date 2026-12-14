import { Block } from "../entities/Block.js";
import type { Sprite } from "../graphics/Sprite.js";

export class Campfire extends Block {
    private active: boolean;
    private frame: number;
    private tickCount: number;
    private interval: number;
    private sprites: Sprite[];

    public constructor (worldX: number, worldY: number, active: boolean, frame: number, tickCount: number, interval: number, sprites: Sprite[]){
        super(worldX, worldY);
        this.active = active;
        this.frame = frame;
        this.tickCount = tickCount;
        this.interval = interval;
        this.sprites = sprites;
    }
    
    public ignite(): void{

    }

    public extinguish(): void{

    }

    public interact(o: object): void{

    }

    public update(): void{

    }

    private emitSmoke(): void{

    }

    public override get blocksSmoke(): boolean {
            return true;
    }
    
}