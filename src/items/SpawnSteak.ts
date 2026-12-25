import { SpawnItem } from "./SpawnItem.js";
import type { SpawnArgs } from "./SpawnArgs.js";
import { Steak, type CookingImages } from "../entities/Steak.js";
import { addEntity } from "../entities/addEntity.js";
import { AssetLoader } from "../graphics/AssetLoader.js";

export class SpawnSteak extends SpawnItem{
        constructor({ x, y, width, height, rotAngle, r, g, b, a, src, zIdx }: SpawnArgs) {
                super(x, y, width, height, rotAngle, r, g, b, a, src, zIdx);
        }

        /** Places a Steak where the item was dropped. */
        public spawn(): void {
                const images = AssetLoader.inst().get("steak") as CookingImages;
                addEntity(new Steak({x: this.rx, y: this.ry, speed: 0, images, zIdx: 5}));
        }
}