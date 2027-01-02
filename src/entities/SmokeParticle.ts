import { RenderableElement } from '../graphics/RenderableElement.ts';
import type { Updateable } from '../core/Updateable.ts';
import { addElement, removeElement } from '../core/Registry.ts';
import { CookingParticle } from './CookingParticle.ts';
import { SIM_CFG } from './SIM_CFG.ts';
import * as RenderManager from '../core/RenderManager.ts';
import { REN_CFG } from '../graphics/REN_CFG.ts';
import * as SpatialGrid from '../core/SpatialGrid.ts';

export type SmokeProps = { x: number; y: number; vx: number; vy: number; life: number };

/** Cosmetic smoke: rises, wobbles, grows and fades, sometimes leaving a wisp behind. */
export class SmokeParticle extends RenderableElement implements Updateable {
        private static readonly SIZE: number = 1 / 100;
        private static readonly ALPHA: number = 0.4;
        private static readonly FADE_TICKS: number = 20;
        private static readonly GROWTH: number = 0.0002;
        private static readonly SLOWDOWN: number = 0.98;
        private static readonly WISP_CHANCE: number = 0.3;
        private static readonly SETTLED_ALPHA: number = 0.6;
        private static readonly SETTLED_LIFE: number = 60;
        /** grid cells to search for a Block above; must cover a Block's size */
        private static readonly SEARCH_RADIUS: number = 6;
        
        private _settled: boolean = false;
        /** per-puff opacity multiplier so the cloud isn't uniform */
        private _density: number = 0.8 + Math.random() * 0.4;
        private _vx: number;
        private _vy: number;
        private _life: number;

        constructor({x, y, vx, vy, life}: SmokeProps){
                       super({rx: x, ry: y, rw: SmokeParticle.SIZE, rh: SmokeParticle.SIZE, rcR: 150, rcG: 150, rcB: 150, rcA: SmokeParticle.ALPHA, rzIdx: REN_CFG.PARTICLE_Z_INDEX});

                this._vx = vx;
                this._vy = vy;
                this._life = life;

                const size = 0.8 + Math.random() * 0.5;
                this._rw *= size;
                this._rh *= size;
        }

        /** update the position and display of an individual SmokeParticle. */
        public update(): void {
                if (!this._settled) this.rise();

                this._life--;
                this.fade();

                if (this._life <= 0 && Math.random() < SmokeParticle.WISP_CHANCE) addElement(new CookingParticle({ x: this._rx, y: this._ry, life: SIM_CFG.STEAM.LIFE }));
                if (this._life <= 0 || this._ry < 0) removeElement(this);
        }

        /** Moves the puff up, stopping it under any Block it reaches. */
        private rise(): void {
                this.drift();
                this.grow();

                const ceiling = this.findCeiling(this._ry + this._vy);
                if (ceiling == null) this._ry += this._vy;
                else this.stopAt(ceiling);
        }

        /**
         * Stops Smoke at the specified world position.
         * @param y vertical stopping position.
         */
        public stopAt(y: number): void {
                this._ry = y;
                this._settled = true;
                this._life = SmokeParticle.SETTLED_LIFE;
        }

        /** Nudges sideways speed by a small random amount so Smoke wobbles as it rises, as well as slowing down. */
        private drift(): void {
                this._vx += (Math.random() - 0.5) * 0.0005;
                this._vy *= SmokeParticle.SLOWDOWN;
                this._rx += this._vx;
        }

        /** Makes Smoke spread out as it rises, keeping it centred. */
        private grow(): void {
                this._rw += SmokeParticle.GROWTH;
                this._rh += SmokeParticle.GROWTH;
                this._rx -= SmokeParticle.GROWTH / 2;
        }

        /** Fades Smoke out over its final ticks. */
        private fade(): void {
                const base = this._settled ? SmokeParticle.SETTLED_ALPHA : SmokeParticle.ALPHA;
                this._rcA = base * this._density * Math.max(0, this._life / SmokeParticle.FADE_TICKS);
        }

        /** Bottom edge of a Block the puff would cross moving up to nextY, or null. */
        private findCeiling(nextY: number): number | null {
                for (const e of SpatialGrid.getNearby(this._rx, this._ry, SmokeParticle.SEARCH_RADIUS)) {
                        if (!('blocksSmoke' in e)) continue;

                        const bottom = e.y + e.h;
                        const inColumn = this._rx < e.x + e.w && this._rx + this._rw > e.x;
                        if (inColumn && this._ry >= bottom && nextY <= bottom) return bottom;
                }
                return null;
        }

        /** Draws the particle as a plain rectangle (no image). */
        public render(ctx: CanvasRenderingContext2D): void {
                const { cvw, cvh } = RenderManager;

                ctx.save();
                ctx.globalAlpha = this._rcA;
                ctx.fillStyle = `rgb(${this._rcR}, ${this._rcG}, ${this._rcB})`;
                ctx.fillRect(this._rx * cvw, this._ry * cvh, this._rw * cvw, this._rh * cvh);
                ctx.restore();
        }
}