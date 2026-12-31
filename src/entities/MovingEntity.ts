import { Entity, type EntityProps } from './Entity.ts';
import { radians, vecComps } from '../lib/trig2D.ts';

/** Properties for constructing MovingEntity */
export interface MovingEntityProps extends EntityProps {
        /** initial simulation momvement speed (scalar) */
        spd: number;
        /** initial simulation movement direction (degrees) (will be convert to radians) */
        dir: number;
}

/** An Entity that's able to move */
export abstract class MovingEntity extends Entity {
        /** simulation scalar momvement speed */
        protected _spd: number;
        /** simulation movement direction (**radians**) */
        protected _dir: number;

        /** simulation velocity x component */
        protected _vx: number;
        /** simulation velocity y component */
        protected _vy: number;

        /** get scalar speed */
        public get spd(): number { return this._spd; }
        /** get direction (**degrees**) */
        public get dir(): number { return this._dir; }

        /** get current real space velocity x component */
        public get vx(): number { return this._vx; }
        /** get current real space velocity y component */
        public get vy(): number { return this._vy; }

        constructor(props: MovingEntityProps) {
                super(props);

                this._spd = props.spd;
                this._dir = radians(props.dir);

                [this._vx, this._vy] = vecComps(props.spd, props.dir);
        }
}
