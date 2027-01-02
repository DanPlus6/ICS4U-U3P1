import { Food } from './Food.ts';
import type { RenEntityProps } from './RenEntity.ts';
import type { Draggable } from '../control/Draggable.ts';
import { mouseToSim } from '../control/MouseToSim.ts';
import { addElement } from '../core/Registry.ts';
import * as RenderManager from '../core/RenderManager.ts';
import * as SpatialGrid from '../core/SpatialGrid.ts';
import { CookingParticle } from './CookingParticle.ts';
import { SIM_CFG } from './SIM_CFG.ts';

export interface SteakProps extends RenEntityProps {
        /** nine images, raw (0) to well cooked (8) */
        images: HTMLImageElement[];
}

/** A Food cooked by the heat above a lit Campfire. */
export class Steak extends Food implements Draggable {
        private static readonly MAX_COOK_HP: number = 180;
        private static readonly COOK_HP_PER_STAGE: number = 20;
        private static readonly EMIT_INTERVAL: number = 5;
        private _cookHp: number = 0;
        private _images: HTMLImageElement[];
        private _emitTimer: number = 0;
        private _exposed: boolean = false;
        private _dragging: boolean = false;

        constructor(props: SteakProps) {
                super(props);
                this._images = [...props.images];
        }

        /** Called by a heat source; cooks at most once per tick. */
        public cook(): void {
                if (this._cookHp < Steak.MAX_COOK_HP) this._exposed = true;
        }

        /** Follows the mouse if dragged, and cooks while heated. */
        public update(): void {
                if (this._dragging) this.followMouse();

                if (!this._exposed) {
                        this._emitTimer = 0;
                        return;
                }
                this._exposed = false;
                this._cookHp++;
                this._emitTimer++;

                if (this._emitTimer >= Steak.EMIT_INTERVAL - Math.floor(this.getCookingStage() / 3)) {
                        this.emitSteam();
                        this._emitTimer = 0;
                }
        }

        public startDrag(): void { this._dragging = true; }
        public stopDrag(): void { this._dragging = false; }

        /**
         * Determines the current cooking stage.
         * @returns The cooking image index (0-8).
         */
        private getCookingStage(): number { return Math.min(Math.floor(this._cookHp / Steak.COOK_HP_PER_STAGE), 8); }

        public render(ctx: CanvasRenderingContext2D): void {
                const img = this._images[this.getCookingStage()];
                if (!img || !img.complete || img.naturalWidth == 0) return;

                const { cvw, cvh } = RenderManager;
                ctx.drawImage(img, this._rx * cvw, this._ry * cvh, this._rw * cvw, this._rh * cvh);
        }

        private emitSteam(): void {
                addElement(new CookingParticle({
                        x: this.x + Math.random() * this.w,
                        y: this.y,
                        life: SIM_CFG.STEAM.LIFE,
                        cookingStage: this.getCookingStage()
                }));
        }

        private followMouse(): void {
                const m = mouseToSim();
                if (!m) return;

                const ox = this.x;
                const oy = this.y;
                this._rx = m.x;
                this._ry = m.y;
                this._x = m.x;
                this._y = m.y;
                SpatialGrid.move(ox, oy, this);
        }
}