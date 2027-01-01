import { Item, type ItemProps } from './Item.ts';
import type { RenEntity, RenEntityProps } from '../entities/RenEntity.ts';
import * as EntityManager from '../core/EntityManager';

/** properties for constructing SpawnItem object */
export interface SpawnItemProps extends ItemProps {
        // nothing here for now; kept for consistency and future uses
}

/** an Item specifically used to spawn entities onto the simulation layer */
export abstract class SpawnItem<T extends RenEntity, P extends RenEntityProps> extends Item {
        /** spawning entity type */
        protected abstract spawnType: T;
        /** spawning entity boilerplate properties */
        protected abstract spawnProps: P;

        constructor(props: SpawnItemProps) {
                super(props);
        }

        /** spawn the designated/corresponding entity to the item */
        protected spawn(): void {
                this.spawnProps.x = this._rx;
                this.spawnProps.y = this._ry;

                EntityManager.spawnEntity(
                        this.spawnType.constructor(), this.spawnProps
                );
        }
}
