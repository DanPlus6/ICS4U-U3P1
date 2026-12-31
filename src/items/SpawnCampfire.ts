import { spawnEntity } from '../core/EntityManager.ts';
import { Campfire } from '../entities/Campfire.ts';
import { SpawnItem } from './SpawnItem.ts';

export class SpawnCampfire extends SpawnItem {
        /** stop dragging */
        public release(): void {
                spawnEntity(
                        Campfire.constructor(),
                        { rx: this._rx, ry: this._ry, FOOD_CONFIG.CAMPFIRE_SPRITE_SRC }
                );
        }
}
