// ===============================================
// class for managing all Entity objects; delegates spawning and removal requests to involved managers (e.g SpatialGrid)
// note: it would be more optimized to use a script over a class, even though it involves manually checking initialization
// note: don't lazy load, exposing readonly initialization status is enough; pls init all managers in index.ts
// ===============================================


import type { Entity, EntityProps } from '../entities/Entity.ts';
import * as SpatialGrid from './SpatialGrid.ts';
import * as GameLoop from './GameLoop.ts';


/** array containing references to active Entity objects */
let active: Entity[];

/** whether the manager has been initialized */
export let inst = false;
/** intializes the EntityManager */
export function init() {
        if (inst) return;

        active = new Array<Entity>();
        if (SpatialGrid.inst && GameLoop.inst) {
                inst = true;
                console.info("EntityManager.init: initialized EntityManager");
        }
}

/** generic constructor type */
type EntityConstructor<T extends Entity, P extends EntityProps> = new (props: P) => T;

/** 
 * generic function to spawn Entity in the Spatial Grid 
 * @param prop properties of Entity
 * @returns whether spawning was successful
 */
export function spawnEntity<T extends Entity, P extends EntityProps>(
        EntityClass: EntityConstructor<T,P>, props: P
): boolean {
        if (!inst) {
                console.error("EntityManager.spawnEntity: called but manager not init");
                return false;
        }

        const newE = new EntityClass(props);
        active.push(newE);
        if (!SpatialGrid.insert(newE)) {
                console.error("EntityManager.spawnEntity: fail to insert to SpatialGrid", newE);
                return false;
        } 
        if (!GameLoop.register(newE)) {
                console.error("EntityManager.spawnEntity: fail to register to GameLoop", newE);
                return false;
        }

        return true;
}

/** removes an Entity */
export function removeEntity(e: Entity): void {
        if (!inst) {
                console.error("EntityManager.removeEntity: called but manager not init");
                return;
        }

        for (let i = 0; i < active.length; i++) {
                if (e.id == active[i]!.id) {
                        SpatialGrid.remove(e);
                        active.splice(i, 1);
                }
        }
}

/** clear all active Entities */
export function clearEntities(): void {
        if (!inst) {
                console.error("EntityManager.clearEntities: called but manager not init");
                return;
        }
        
        SpatialGrid.removeAll();
        active = [];
        console.info("EntityManager.clearEntities: cleared all entities");
}
