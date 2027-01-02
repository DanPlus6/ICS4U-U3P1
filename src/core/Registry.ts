// TODO: create middleman managers for spawning everything
// TODO: merge Register with EntityManager
// NOTE: for everything might be god class, even if a manager; maybe split into two registers for render and sim layers

/**
 * Central place for registering game elements with the managers, so that
 * game elements don't need to know which managers exist.
 */
import type { Entity, EntityProps } from '../entities/Entity.ts';
import type { Renderable } from '../graphics/Renderable.ts';
import type { Updateable } from './Updateable.ts';
import * as EntityManager from './EntityManager.ts';
import * as GameLoop from './GameLoop.ts';
import * as RenderManager from './RenderManager.ts';

/** Spawns a simulation Entity. */
export function addEntity<P extends EntityProps>(EntityClass: new (props: P) => Entity, props: P): boolean {
        return EntityManager.spawnEntity(EntityClass, props);
}

/** Removes a simulation Entity. */
export function removeEntity(e: Entity): void {
        EntityManager.removeEntity(e);
}

/** Registers a render-layer-only element (e.g. a particle). */
export function addElement(el: Renderable & Updateable): void {
        GameLoop.register(el);
        RenderManager.register(el);
}

/** Removes a render-layer-only element. */
export function removeElement(el: Renderable & Updateable): void {
        GameLoop.remove(el);
        RenderManager.remove(el);
}
