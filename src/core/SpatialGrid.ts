// ============================================
// spatial grid for containing "real-space layer" game elements (Entity)
// for optimizing proximity reliant object-to-object checks such as collision detection
// grid cells division are proportional to viewport dimensions; if cannot divide fully
// based on configured dimensions, final cells will use remainder
// ============================================


import { CONFIG } from "../CONFIG.ts";
import type { Entity } from "../entities/Entity.ts";
import { floorDiv } from "../lib/floorDiv.ts";

/** grid to store Entity */
let grid: Map<string, Entity[]>;
/** desired width of each spatial cell in the grid */
let gcw: number;
/** desired height of each spatial cell in the grid */
let gch: number;

/** manager initialization state */
let inst = false;
/** initialize spatial grid */
export function init() {
        let vw = document.documentElement.clientWidth;
        let vh = document.documentElement.clientHeight;

        gcw = Math.floor(CONFIG.SPATIAL_CELL_WIDTH * vw);
        gch = Math.floor(CONFIG.SPATIAL_CELL_HEIGHT * vh);

        grid = new Map<string, Entity[]>();

        // pre-allocate cells of spatial grid 
        for (
                let x = 0; 
                x < ((vw + gcw - 1) / gcw);
                ++x
        ) {
                for (
                        let y = 0;
                        y < ((vh + gch - 1) / gch);
                        ++y
                ) {
                        grid.set(`${x},${y}`, new Array<Entity>());
                }
        }

        inst = true;
}

/**
 * Add an entity to a cell in the spatial grid based on their location
 * @param e Entity to be added to spatial grid
 */
export function insert(e: Entity): void {
        if (!inst) {
                console.error("SpatialGrid.insert: called but manager not init");
                return;
        }
        grid.get(posToKey(e.x, e.y))!.push(e);
}

/** 
 * Remove an entity from the spatial grid
 * 
 * @param e entity to be removed
 */
export function remove(e: Entity): void {
        if (!inst) {
                console.error("SpatialGrid.insert: called but manager not init");
                return;
        }

        const k: string = posToKey(e.x, e.y);
        const cell: Entity[] = grid.get(k) ?? [];

        for (let i = 0; i < cell.length; ++i) {
                if (cell[i]!.id == e.id) cell.splice(i, 1);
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
        if (isInvalid(ogx) || isInvalid(ogy) || isInvalid(e.x) || isInvalid(e.y)) {
                console.error(`SpatialGrid.move: invalid old coords or new coords: ${ogx},${ogy},${e}`);
                return;
        }

        // coords to cellkeys
        const oldK: string = posToKey(ogx, ogy);
        const newK: string = posToKey(e.x, e.y);

        // update grid only when the entity changed cells
        if (oldK != newK) {
                remove(e);
                insert(e);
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

        const nearbyE: Entity[] = [];

        // validate input
        if (isInvalid(x) || isInvalid(y)) {
                console.error(`SpatialGrid.getNearby: invalid coords given: ${x},${y}`);
                return [];
        }
        r = Math.abs(r ?? 0);

        // get center/containing cell's cellkey
        const [cx, cy]: number[] = posToKey(x, y).split(',').map(Number);
        if (isInvalid(cx) || isInvalid(cy)) {
                console.error(`SpatialGrid.getNearby: invalid cellkey got: [${x},${y}]`);
                return [];
        }

        // check adjacent and current cells
        for (let dx = -r; dx <= r; dx++) {
                for (let dy = -r; dy <= r; dy++) {
                        nearbyE.push(
                                ...grid.get(`${cx! + dx},${cy! + dy}`) ?? []
                        );
                }
        }

        return nearbyE;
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
        if (isInvalid(x) || isInvalid(y)) {
                console.error(`SpatialGrid.posToKey: invalid x or y; supplied {${x},${y}}`);
                return '0,0';
        }
        return `${floorDiv(x,gcw)}, ${floorDiv(y,gch)}`;
}

/**
 * unified argument validator for SpatialGrid methods
 * @param n value to check
 * @returns true if value is INVALID and false if it's VALID
 */
function isInvalid(n: number | undefined): boolean {
        if (typeof n != 'number') return true;
        if (isNaN(n)) return true;
        if (n < 0) return true;

        return false;
}
