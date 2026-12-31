import { Entity, type EntityProps } from './Entity.ts';
import type { Renderable } from '../graphics/Renderable.ts';
import { RENDER_CONFIG } from '../graphics/RENDER_CONFIG.ts';
import { SIM_CONFIG } from './SIM_CONFIG.ts';

/** RenderableEntity constructor args */
export interface RenderableEntityProps extends EntityProps {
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

/** 
 * An Entity that is also rendered onto the render layer and 
 * visible for the user to see 
 */
export abstract class RenderableEntity extends Entity implements Renderable {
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

        constructor(props: RenderableEntityProps) {
                super(props);

                this._rw = props.rw ?? props.w ?? SIM_CONFIG.SPATIAL_CELL_WIDTH;
                this._rh = props.rh ?? props.h ?? SIM_CONFIG.SPATIAL_CELL_HEIGHT;
                this._rRot = props.rot ?? 0;

                this._rcR = props.rcR ?? 255;

                this._rzIdx = Math.min(props.rzIdx, RENDER_CONFIG.ENTITY_DEFAULT_Z_INDEX);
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
