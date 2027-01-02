import type { Renderable } from '../graphics/Renderable.ts';
import { Entity, type EntityProps } from './Entity.ts';
import type { RenElemProps } from '../graphics/RenElement.ts';
import { SIM_CFG } from './SIM_CFG.ts';
import { REN_CFG } from '../graphics/REN_CFG.ts';

/** RenEntity constructor args */
export interface RenEntityProps extends EntityProps, RenElemProps {
        // nothing here for now, kept for consistency and future usage
        // NOTE regarding double inheritance of an interface: although it looks horrible
        // and is definitely an unclean solution to resolve the diamond problem of a game element
        // being both a renderable element and also a simulated element:
        // it is at least 1. not double inheritance for a class and
        // 2. I feel it'd still be more clean than doing `type RenEntityProps = EntityProps & RenElemProps`
};

/** 
 * An Entity that is also rendered onto the render layer and 
 * visible for the user to see 
 */
export abstract class RenEntity extends Entity implements Renderable {
        /** render element x coordinate */
        protected _rx: number;
        /** render element y coordinate */
        protected _ry: number;

        /** render layer width */
        protected _rw: number;
        /** render layer height */
        protected _rh: number;
        /** rendered element rotation angle */
        protected _rRot: number;

        /** rgba overlay red value */
        protected _rcR: number;
        /** rgba overlay green value */
        protected _rcG: number;
        /** rgba overlay blue value */
        protected _rcB: number;
        /** rgba overlay alpha (opacity) value */
        protected _rcA: number;

        /** render priority */
        protected _rzIdx: number;

        constructor(props: RenEntityProps) {
                super(props);

                // NOTE: should able ignore rx,ry as they should equal x,y at least during initial spawning
                this._rx = props.x;
                this._ry = props.y;

                this._rw = props.rw ?? props.w ?? SIM_CFG.SPATIAL_CELL_WIDTH;
                this._rh = props.rh ?? props.h ?? SIM_CFG.SPATIAL_CELL_HEIGHT;
                this._rRot = props.rot ?? 0;

                this._rcR = props.rcR ?? 255;
                this._rcG = props.rcG ?? 255;
                this._rcB = props.rcB ?? 255;
                this._rcA = props.rcA ?? 1;

                this._rzIdx = Math.min(props.rzIdx, REN_CFG.ENTITY_DEFAULT_Z_IDX);
        }

        /** rendered element x coordinate */
        get rx(): number { return this._rx; }
        /** rendered element y coordinate */
        get ry(): number { return this._ry; }

        /** rendered element width */
        get rw(): number { return this._rw; }
        /** rendered element height */
        get rh(): number { return this._rh; }
        /** rendered element/sprite rotation angle in **degrees** */
        get rRot(): number { return this._rRot; }

        /** rendered element color RGBA red value (0-255) */
        get rcR(): number { return this._rcR; }
        /** rendered element color  { return this._rcG; }RGBA green value (0-255) */
        get rcG(): number { return this._rcG; }
        /** rendered element color RGBA blue value (0-255) */
        get rcB(): number { return this._rcB; }
        /** rendered element RGBA alpha/opacity value (0.0-1.0) */
        get rcA(): number { return this._rcA; }

        /** render priority (similar to CSS z-index) */
        get rzIdx(): number { return this._rzIdx; }
}
