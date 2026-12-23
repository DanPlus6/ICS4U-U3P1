import { SpawnItem } from "./SpawnItem.js";
import { Steak, type CookingImages } from "../entities/Steak.js";
import type { Entity } from "../entities/Entity.js";
import { AssetLoader } from "../graphics/AssetLoader.js";

export class SpawnSteak extends SpawnItem{
        private addEntity: (e: Entity) => void;

        constructor(
                x: number, y: number, width: number, height: number, rotAngle: number, r: number, g: number, b: number, a: number, src: string, zIdx: number, addEntity: (e: Entity) => void) {
                super(x, y, width, height, rotAngle, r, g, b, a, src, zIdx);
                this.addEntity = addEntity;
        }

        public spawn(x: number, y: number): void {
                const images = AssetLoader.inst().get("steak") as CookingImages;
                this.addEntity(new Steak(x, y, 0, images, 5, this.addEntity));
        }
}