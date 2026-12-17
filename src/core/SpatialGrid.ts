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
                // final "edge" cells use remainder dimension if cannot fit
                for (let x = 0; x < ((this._vw + this._cw - 1) / this._cw); ++x) {
                        for (let y = 0; y < ((this._vh + this._ch - 1) / this._ch); ++y) {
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
                        const k: string = this.posToKey(e.x, e.y);
                        this._grid.get(k)!.push(e);
                }
        }

        /** 
         * Remove an entity from the spatial grid
         * 
         * # NOTE: Entity's attributes are mutable so direct comparison (i.e Array.indexOf) will NOT WORK
         * 
         * @param e entity to be removed
         */
        public remove(e: Entity): void {
                const k: string = this.posToKey(e.x, e.y);
                const cell: Entity[] = this._grid.get(k) ?? [];

                const idx: number = cell!.indexOf(e);
                if (idx != -1) cell!.splice(idx, 1);
        }

        /**
         * Update an entity's position in the spatial grid if they have moved to a different cell
         * 
         * # NOTE: Entity's attributes are mutable so direct comparison (i.e Array.indexOf) will NOT WORK
         * 
         * @param ox old x coordinate
         * @param oy old y coordinate
         * @param e object containing current updated entity
         */
        public move(ox: number, oy: number, e: Entity): void {
                const ok: string = this.posToKey(ox, oy);
                const nk: string = this.posToKey(e.x, e.y);

                // update grid only when the entity changed cells
                if (ok != nk) {
                        this.remove(e);
                        this.insert(e);
                }
        }

        /**
         * Get entities nearby an entitiy or location
         * @param e the focus entity
         * @param x real-space x coordinate
         * @param y real-space y coordinate
         * @returns array of references to entities in same spatial and nearby spatial cells
         */
        public getNearby(e?: Entity, x?: number, y?: number): Entity[] {
                const nearby: Entity[] = [];
                if (!e && x === undefined && y === undefined) return [];

                // check adjacent and current cells
                for (let dx = -1; dx <= 1; dx++) {
                        for (let dy = -1; dy <= 1; dy++) {
                                const k = this.posToKey(
                                        (e.x ?? x) + dx*this._cw,
                                        (e.y ?? y) + dy*this._ch
                                );
                                // only append neighbors from cells that exist
                                if (this._grid.has(k)) nearby.push(...this._grid.get(k) ?? []);
                        }
                }

                return nearby;
        }
        
        /**
         * Get cell key pointing to the cell housing a requested location
         * @param x x coordinate
         * @param y y coordinate
         * @returns cell key of location
         */
        private posToKey(x: number, y: number): string {
                if (
                        typeof x == 'undefined' || x == null || x < 0
                        || typeof y == 'undefined' || y == null || y < 0
                ) {
                        console.error(`SpatialGrid._posToKey(): invalid params {${x},${y}}`);
                        return '0,0';
                }
                return `${((x+this._cw-1)/this._cw)}, ${((y+this._ch-1)/this._ch)}`;
        }
}

