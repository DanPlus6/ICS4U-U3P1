import { parseArgs } from "node:util";
import { CONFIG } from "../CONFIG.ts";
import type { Entity } from "../entities/Entity.ts";

export class SpatialGrid {
        /** store singleton instance */
        static _inst: SpatialGrid;

        /** grid to store Entity */
        private _grid: Map<string, Entity[]>;

        /** desired width of each spatial cell in the grid */
        private readonly _cw: number;
        /** desired height of each spatial cell in the grid */
        private readonly _ch: number;

        /** viewport width */
        private readonly _vw: number;
        /** viewport height */
        private readonly _vh: number;

        /**
         * initialize spatial grid based on viewport dimensions
         * if cannot divide fully based on configured dimension, 
         * final cells will use remainder
         */
        private constructor() {
                this._vw = document.documentElement.clientWidth;
                this._vh = document.documentElement.clientHeight;

                this._cw = CONFIG.SPATIAL_CELL_WIDTH;
                this._ch = CONFIG.SPATIAL_CELL_HEIGHT;

                this._grid = new Map<string, Entity[]>();

                // pre-allocate cells of spatial grid 
                for (
                        let x = 0; 
                        x < ((this._vw + this._cw - 1) / this._cw); 
                        ++x
                ) {
                        for (
                                let y = 0; 
                                y < ((this._vh + this._ch - 1) / this._ch); 
                                ++y
                        ) {
                                this._grid.set(`${x},${y}`, new Array<Entity>());
                        }
                }
        }

        /**
         * get the instance of SpatialGrid singleton
         * 
         * spatial grid for containing "real-space layer" game elements (Entity)
         * for optimizing proximity reliant object-to-object checks such as collision detection
         */
        public static get inst(): SpatialGrid {
                if (!SpatialGrid._inst) {
                        SpatialGrid._inst = new SpatialGrid();
                }
                return SpatialGrid._inst;
        }

        /**
         * Add an entity to a cell in the spatial grid based on their location
         * @param e Entity to be added to spatial grid
         */
        public insert(e: Entity): void {
                if (this._grid) {
                        this._grid.get(this.posToKey(e.x, e.y))!.push(e);
                }
        }

        /** 
         * Remove an entity from the spatial grid
         * 
         * @param e entity to be removed
         */
        public remove(e: Entity): void {
                const k: string = this.posToKey(e.x, e.y);
                const cell: Entity[] = this._grid.get(k) ?? [];

                for (let i = 0; i < cell.length; ++i) {
                        if (cell[i]!.id == e.id) cell.splice(i,1);
                }
        }

        /**
         * Update an entity's position in the spatial grid if they have moved to a different cell
         * 
         * @param ox original x coordinate
         * @param oy original y coordinate
         * @param e current (updated) entity object
         */
        public move(ogx: number, ogy: number, e: Entity): void {
                // validate input
                if (this.ivd(ogx) || this.ivd(ogy) || this.ivd(e.x) || this.ivd(e.y)) {
                        console.error(`[SpatialGrid.move()]: invalid old coords or new coords: ${ogx},${ogy},${e}`);
                        return;
                }

                // coords to cellkeys
                const oldK: string = this.posToKey(ogx, ogy);
                const newK: string = this.posToKey(e.x, e.y);

                // update grid only when the entity changed cells
                if (oldK != newK) {
                        this.remove(e);
                        this.insert(e);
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
        public getNearby(x: number, y: number, r: number = 1): Entity[] {
                const nearbyE: Entity[] = [];

                // validate input
                if (this.ivd(x) || this.ivd(y)) {
                        console.error(`[SpatialGrid.getNearby()]: invalid coords given: ${x},${y}`);
                        return [];
                }
                r = Math.abs(r ?? 0);

                // get center/containing cell's cellkey
                const [cx, cy]: readonly number[] = this.posToKey(x, y).split(',').map(Number);
                if (this.ivd(cx) || this.ivd(cy)) {
                        console.error(`[SpatialGrid.getNearby()]: invalid cellkey got: [${x},${y}]`);
                        return [];
                }
                
                // check adjacent and current cells
                for (let dx = -r; dx <= r; dx++) {
                        for (let dy = -r; dy <= r; dy++) {
                                nearbyE.push(
                                        ...this._grid.get(`${cx! + dx},${cy! + dy}`) ?? []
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
        private posToKey(x: number, y: number): string {
                // validate input
                if (this.ivd(x) || this.ivd(y)) {
                        console.error(`[SpatialGrid._posToKey()]: invalid x or y; supplied {${x},${y}}`);
                        return '0,0';
                }
                return `${(x + this._cw - 1) / this._cw}, ${(y + this._ch - 1) / this._ch}`;
        }

        /**
         * unified argument validator for SpatialGrid methods
         * @param n value to check
         * @returns true if value is INVALID and false if it's VALID
         */
        private ivd(n: number | undefined): boolean {
                if (typeof n != 'number') return true;
                if (isNaN(n)) return true;
                if (n < 0) return true;

                return false;
        }
}

