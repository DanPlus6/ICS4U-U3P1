import { GameElement, type GameElProps } from '../core/GameElement.ts';
import type { Renderable } from './Renderable.ts';
import { SIM_CFG } from '../entities/SIM_CFG.ts';
import { REN_CFG } from './REN_CFG.ts';

/** construction RenElement construction properties */
export interface RenElemProps extends GameElProps {
        /** rendered element initial x coordinate */
        rx: number;
        /** rendered element initial y coordinate */
        ry: number;

        /** rendered element height as fraction of simulation width */
        rw?: number;
        /** rendered element width as fraction of simulation height */
        rh?: number;
        /** rendered element rotation angle in degrees */
        rRot?: number;

        /** rendered element RGBA overlay red value (0-255) */
        rcR?: number;
        /** rendered element RGBA overlay green value (0-255) */
        rcG?: number;
        /** rendered element RGBA overlay blue value (0-255) */
        rcB?: number;
        /** rendered element RGBA overlay alpha value (0.0-1.0) */
        rcA?: number;

        /** rendering priority (layering like CSS z-index) */
        rzIdx: number
};

/** a renderable game element existing only on the render layer  */
export abstract class RenElement extends GameElement implements Renderable {
        /** view-layer x coordinate */
        protected _rx: number;
        /** view-layer y coordinate */
        protected _ry: number;
        
        /** view-layer x coordinate */
        protected _rw: number;
        /** view-layer x coordinate */
        protected _rh: number;
        /** view-layer rotational angle in **degrees** */
        protected _rRot: number;
        
        /** view-layer color RGBA red value (0-255) */
        protected _rcR: number;
        /** view-layer color RGBA green value (0-255) */
        protected _rcG: number;
        /** view-layer color RGBA blue value (0-255) */
        protected _rcB: number;
        /** view-layer RGBA alpha/opacity value (0.0-1.0) */
        protected _rcA: number;
        
        /** view-layer "z coordinate" -- rendering priority (similar to CSS z-index) */
        protected _rzIdx: number;

        public get rx(): number { return this._rx; }
        public get ry(): number { return this._ry; }
        public get rw(): number { return this._rw; }
        public get rh(): number { return this._rh; }
        public get rRot(): number { return this._rRot; }
        public get rcR(): number { return this._rcR; }
        public get rcG(): number { return this._rcG; }
        public get rcB(): number { return this._rcB; }
        public get rcA(): number { return this._rcA; }
        public get rzIdx(): number { return this._rzIdx; }

        constructor(props: RenElemProps) {
                super();

                // NOTE: should able ignore rx,ry as they should equal x,y at least during initial spawning
                this._rx = props.rx;
                this._ry = props.ry;

                this._rw = props.rw ?? SIM_CFG.SPATIAL_CELL_WIDTH;
                this._rh = props.rh ?? SIM_CFG.SPATIAL_CELL_HEIGHT;
                this._rRot = props.rRot ?? 0;

                this._rcR = props.rcR ?? 255;
                this._rcG = props.rcG ?? 255;
                this._rcB = props.rcB ?? 255;
                this._rcA = props.rcA ?? 1;

                this._rzIdx = Math.min(props.rzIdx, REN_CFG.ENTITY_DEFAULT_Z_INDEX);
        }
}
