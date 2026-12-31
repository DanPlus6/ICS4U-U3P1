// ============================================
// spatial grid for containing "real-space layer" game elements (Entity)
// for optimizing proximity reliant object-to-object checks such as collision detection
// grid cells division are proportional to viewport dimensions; if cannot divide fully
// based on configured dimensions, final cells will use remainder
// ============================================


import { SIM_CONFIG } from '../entities/SIM_CONFIG.ts';
import type { Entity } from '../entities/Entity.ts';

/** grid to store Entity */
let grid: Map<string, Entity[]>;
/** desired width of each spatial cell in the grid */
let gcw: number;
/** desired height of each spatial cell in the grid */
let gch: number;

/** manager initialization state */
export let inst = false;
/** initialize spatial grid */
export function init() {
        let vw = document.documentElement.clientWidth;
        let vh = document.documentElement.clientHeight;

        gcw = Math.floor(SIM_CONFIG.SPATIAL_CELL_WIDTH * vw);
        gch = Math.floor(SIM_CONFIG.SPATIAL_CELL_HEIGHT * vh);

        grid = new Map<string, Entity[]>();

        // pre-allocate cells of spatial grid 
        for (let x = 0; x < Math.floor(vw / gcw); ++x) {
                for (let y = 0; y < Math.floor(vh / gch); ++y) {
                        grid.set(`${x},${y}`, new Array<Entity>());
                }
        }

        inst = true;
}

/**
 * Get cell key pointing to the cell housing a requested location
 * @param x x coordinate
 * @param y y coordinate
 * @returns cell key of location; fallback '0,0' on error
 */
function posToKey(x: number, y: number): string {
        if (!inst) {
                console.error("SpatialGrid.insert: called but manager not init");
                return '0,0';
        }

        // validate input
        if (invalCord(x) || invalCord(y)) {
                console.error(`SpatialGrid.posToKey: invalid x or y; supplied {${x},${y}}`);
                return '0,0';
        }
        return `${Math.floor(x / gcw)}, ${Math.floor(y / gch)}`;
}

/**
 * universal coordinate validator for SpatialGrid methods
 * @param n value to check
 * @returns true if value is INVALID and false if it's VALID
 */
function invalCord(n: number | undefined): boolean {
        if (typeof n != 'number') return true;
        if (isNaN(n)) return true;
        if (n < 0) return true;

        return false;
}

/**
 * Add an entity to a cell in the spatial grid based on their location
 * @param e Entity to be added to spatial grid
 * @param k cellkey override, this should never be ever passed except by SpatialGrid's own methods
 */
export function insert(e: Entity, k?: string): boolean {
        if (!inst) {
                console.error("SpatialGrid.insert: called but manager not init");
                return false;
        }
        
        grid.get(k ?? posToKey(e.x, e.y))!.push(e);
        return true;
}

/** 
 * Remove an entity from the spatial grid
 * 
 * @param e entity to be removed
 * @param k cellkey override, this should never be ever passed except by SpatialGrid's own methods
 * @returns whether successfully found and removed entity
 */
export function remove(e: Entity, k?: string): boolean {
        if (!inst) {
                console.error("SpatialGrid.insert: called but manager not init");
                return false;
        }

        const key: string = k ?? posToKey(e.x, e.y);
        const cell: Entity[] = grid.get(key) ?? [];

        for (let i = 0; i < cell.length; ++i) {
                if (cell[i]!.id == e.id) {
                        cell.splice(i, 1);
                        return true;
                }
        }

        return false;
}

/** 
 * remove all contained (referenced) entities in the spatial grid
 * this is a nuclear method, caution using it
 * @returns whether removal succeeded
 */
export function removeAll(): boolean {
        if (!inst) {
                console.error("SpatialGrid.removeAll: called but manager not init");
                return false;
        }

        try { 
                grid.clear();
                console.info("SpatialGrid.removeAll: cleared all entities from spatial grid");

                return true;
        } catch (e: unknown) {
                if (e instanceof Error) console.error(`SpatialGrid.removeAll: failed; ${e.message}`);
                else console.error("SpatialGrid.removeAll: failed, unknown error");

                return false;
        }
}

/**
 * Update an entity's position in the spatial grid if they have moved to a different cell
 * 
 * @param ox original x coordinate
 * @param oy original y coordinate
 * @param e current (updated) entity object
 */
export function move(ogx: number, ogy: number, e: Entity): void {
        if (!inst) {
                console.error("SpatialGrid.insert: called but manager not init");
                return;
        }

        // validate input
        if (invalCord(ogx) || invalCord(ogy) || invalCord(e.x) || invalCord(e.y)) {
                console.error(`SpatialGrid.move: invalid old coords or new coords: ${ogx},${ogy},${e.x},${e.y}`);
                return;
        }

        const oldKey = posToKey(ogx, ogy);
        const newKey = posToKey(e.x,e.y);
        // update grid only when the entity changed cells
        if (oldKey != newKey) {
                remove(e, oldKey);
                insert(e, newKey);
        }
}

/**
 * Get entities nearby of a position
 * @param x x coordinate
 * @param y y coordinate
 * @param r (positive) radius of cells surrounding containing cell of a position to check; fallback 0 on 
 * failure, meaning only check containing cell of provided position
 * @returns array of references to entities in nearby spatial cells; fallback empty arr on error
 */
export function getNearby(x: number, y: number, r: number = 1): Entity[] {
        if (!inst) {
                console.error("SpatialGrid.insert: called but manager not init");
                return [];
        }

        // validate input
        if (invalCord(x) || invalCord(y)) {
                console.error(`SpatialGrid.getNearby: invalid coords given: ${x},${y}`);
                return [];
        }
        r = Math.abs(r ?? 0);

        const nearby: Entity[] = [];

        // get center/containing cell's cellkey
        const [cx, cy]: number[] = posToKey(x, y).split(',').map(Number);
        if (invalCord(cx) || invalCord(cy)) {
                console.error(`SpatialGrid.getNearby: invalid cellkey got: [${x},${y}]`);
                return [];
        }

        // check adjacent and current cells
        for (let dx = -r; dx <= r; dx++) {
                for (let dy = -r; dy <= r; dy++) {
                        nearby.push(
                                ...grid.get(`${cx! + dx},${cy! + dy}`) ?? []
                        );
                }
        }

        return nearby;
}

