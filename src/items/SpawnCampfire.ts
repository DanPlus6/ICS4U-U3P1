import { EntityManager } from "../core/EntityManager.js";
import { Campfire } from "../entities/Campfire.js";
import { SpawnItem } from "./SpawnItem.js";

export class SpawnCampfire extends SpawnItem {
        /** stop dragging */
        public release(): void {
                EntityManager.spawn(new Campfire(
                        this._rx, this._ry, FOOD_CONFIG.CAMPFIRE_SPRITE_SRC
                ));
        }
}
