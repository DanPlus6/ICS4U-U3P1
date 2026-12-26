// ===============================================
// class for managing all Entity objects; delegates spawning and removal requests to involved managers (e.g SpatialGrid)
// note: it would be more optimized to use a script over a class, even though it involves manually checking initialization
// note: don't lazy load, exposing readonly initialization status is enough; pls init all managers in index.ts
// ===============================================


import { Entity } from "../entities/Entity.js";
import { GameLoop } from "./GameLoop.js";
import { SpatialGrid } from "./SpatialGrid.js";
import { register } from './RenderManager';


/** array containing references to active Entity objects */
let active: Entity[];

/** whether the manager has been initialized */
export let inst = false;
/** intializes the EntityManager */
export function init() {
        active = new Array<Entity>();
        if (SpatialGrid.inst) inst = true;
}

/** generic constructor type */
type EntityConstructor<T extends Entity, P extends EntityProps> = new (props: P) => T;

/** 
 * generic function to spawn Entity in the Spatial Grid 
 * @param prop properties of Entity
 * @returns whether spawning was successful
 */
export function spawnEntity<T extends Entity, P extends EntityProps>(
        EntityClass: EntityConstructor<T,P>, prop: EntityProps
): boolean {
        if (!inst) {
                console.error("EntityManager.spawnEntity: called before EntityManager init!");
                return false;
        }

        const newE = new EntityClass(prop);
        active.push(newE);
        SpatialGrid.insert(newE);
        GameLoop.register(newE);
}

/** removes an Entity */
export function removeEntity(e: Entity): void {
        if (!inst) {
                console.error("EntityManager.removeEntity: called before EntityManager init!");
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
                console.error("EntityManager.clearEntities: called before EntityManager init!");
                return;
        }
        SpatialGrid.clearAll();
        active = [];
}
