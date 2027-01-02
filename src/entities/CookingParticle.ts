import { RenderableElement } from '../graphics/RenderableElement.ts';
import type { Updateable } from '../core/Updateable.ts';
import { removeElement } from '../core/Registry.ts';
import * as RenderManager from '../core/RenderManager.ts';
import { REN_CFG } from '../graphics/REN_CFG.ts';
import { SIM_CFG } from './SIM_CFG.ts';

/** cookingStage (0-8) is given for Steak steam and left out for smoke wisps */
export type CookingProps = { x: number; y: number; life: number; cookingStage?: number };

/** Cosmetic steam/wisp: rises in a wave, shrinks and fades. */
export class CookingParticle extends RenderableElement implements Updateable {
        private static readonly SIZE: number = 1 / 100;
        private static readonly FADE_TICKS: number = 10;
        private static readonly SHRINK: number = 0.96;
        private static readonly SWAY: number = 0.001;
        private _vx: number;
        private _vy: number;
        private _life: number;
        private _age: number = 0;

        /** Creates a CookingParticle tinted by the Steak's cooking stage (0-8). */
        constructor({x, y, life, cookingStage}: CookingProps){
                super({
                        rx: x, ry: y, rw: CookingParticle.SIZE, rh: CookingParticle.SIZE,
                        rcR: cookingStage == undefined ? 200 : Math.round(255 - 115 * cookingStage / 8),
                        rcG: cookingStage == undefined ? 200 : Math.round(170 - 80 * cookingStage / 8),
                        rcB: cookingStage == undefined ? 200 : Math.round(180 - 120 * cookingStage / 8),
                        rzIdx: REN_CFG.PARTICLE_Z_INDEX
                });

                this._vx = (Math.random() - 0.5) * SIM_CFG.STEAM.SPREAD;
                this._vy = -SIM_CFG.STEAM.RISE_SPEED;
                this._life = life;
        }

        /** Updates the visual particle. */
        public update(): void {
                this._age++;
                this._rx += this._vx + Math.sin(this._age * 0.5) * CookingParticle.SWAY;
                this._ry += this._vy;
                this._rw *= CookingParticle.SHRINK;
                this._rh *= CookingParticle.SHRINK;

                this._life--;
                this._rcA = Math.max(0, Math.min(1, this._life / CookingParticle.FADE_TICKS));

                if (this._life <= 0 || this._ry < 0) removeElement(this);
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
