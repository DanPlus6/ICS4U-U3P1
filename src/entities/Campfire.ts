import { Block, type BlockProps } from './Block.ts';
import type { Draggable } from '../control/Draggable.ts';
import { mouseToSim } from '../control/MouseToSim.ts';
import { addElement } from '../core/Registry.ts';
import * as RenderManager from '../core/RenderManager.ts';
import * as SpatialGrid from '../core/SpatialGrid.ts';
import { SmokeParticle } from './SmokeParticle.ts';
import { SIM_CFG } from './SIM_CFG.ts';

export interface CampfireProps extends BlockProps {
        /** unlit logs */
        inactiveImage: HTMLImageElement;
        /** logs with flame, animation frames */
        flameImages: HTMLImageElement[];
};

export class Campfire extends Block {
        private static readonly EMIT_INTERVAL: number = 10;
        private static readonly ANIM_INTERVAL: number = 3;
        /** height of the invisible hitbox above the fire */
        private static readonly HEAT_HEIGHT: number = 0.15;
        /** grid cells to search around the fire; must cover the heat zone */
        private static readonly SEARCH_RADIUS: number = 8;

        
        private _emitTimer: number;
        private _animTimer: number;
        private _frame: number;
        private _lit: boolean;
        private _dragging: boolean = false;
        private _inactiveImage: HTMLImageElement;
        private _flameImages: HTMLImageElement[];


        /** Creates an unlit Campfire. */
        constructor(props: CampfireProps){
                super(props);
                this._inactiveImage = props.inactiveImage;
                this._flameImages = [...props.flameImages];
        }

        /** Ignites the Campfire. (Called from FlintAndSteel) */
        public ignite(): void {
                if (this._lit) return;

                this._lit = true;
                this._frame = 0;
                this._animTimer = 0;
                this._emitTimer = Campfire.EMIT_INTERVAL - 1;
        }

        /** Extinguishes the Campfire. (Called from Extinguisher) */
        public extinguish(): void {
                this._lit = false;

        }

        public update(): void {
                if (this._dragging) this.followMouse();
                if (!this._lit) return;

                this.animate();
                this.heatFood();

                this._emitTimer++;
                if (this._emitTimer >= Campfire.EMIT_INTERVAL) {
                        this.emitSmoke();
                        this._emitTimer = 0;
                }
        }
        public startDrag(): void { this._dragging = true; }

        /** Drops the Campfire and snaps it to the grid. */
        public stopDrag(): void {
                this._dragging = false;
                const w = SIM_CFG.SPATIAL_CELL_WIDTH
                const h = SIM_CFG.SPATIAL_CELL_HEIGHT;
                this.moveTo(Math.round(this.x / w) * w, Math.round(this.y / h) * h);
        }

        public render(ctx: CanvasRenderingContext2D): void {
                const img = this._lit ? this._flameImages[this._frame] : this._inactiveImage;
                if (!img || !img.complete || img.naturalWidth == 0) return;

                const { cvw, cvh } = RenderManager;
                ctx.drawImage(img, this._rx * cvw, this._ry * cvh, this._rw * cvw, this._rh * cvh);
        }

        /** Cooks anything with a cook() method that overlaps the heat zone. */
        private heatFood(): void {
                for (const e of SpatialGrid.getNearby(this.x, this.y, Campfire.SEARCH_RADIUS)) {
                        const overlaps = e.x < this.x + this.w && e.x + e.w > this.x && e.y < this.y && e.y + e.h > this.y - Campfire.HEAT_HEIGHT;

                        if (overlaps && 'cook' in e && typeof e.cook == 'function') e.cook();
                }
        }

        private animate(): void {
                this._animTimer++;
                if (this._animTimer < Campfire.ANIM_INTERVAL) return;

                this._animTimer = 0;
                const count = this._flameImages.length;
                if (count > 1) this._frame = (this._frame + 1 + Math.floor(Math.random() * (count - 1))) % count;
        }


        /** Creates a SmokeParticle at the Campfire's position. */
        private emitSmoke(): void {
                addElement(new SmokeParticle({
                        x: this.x + this.w * 0.3 + Math.random() * this.w * 0.2,
                        y: this.y,
                        vx: 0,
                        vy: -SIM_CFG.SMOKE.RISE_SPEED - Math.random() * SIM_CFG.SMOKE.RISE_VARIATION,
                        life: SIM_CFG.SMOKE.LIFE
                }));
        }

        private followMouse(): void {
                const m = mouseToSim();
                if (m) this.moveTo(m.x, m.y);
        }

        private moveTo(x: number, y: number): void {
                const ox = this.x, oy = this.y;
                this._x = x;
                this._rx = x;
                this._y = y;
                this._ry = y;
                SpatialGrid.move(ox, oy, this);
        }
}
