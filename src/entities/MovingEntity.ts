import { Entity, type EntityProps } from "./Entity";

export interface MovingEntityProps extends EntityProps {
        /** starting simulation momvement speed (constant) (scalar; positive int) */
        speed: number;
        /** starting simulation movement direction (degrees) */
        theta: number;
}

export abstract class MovingEntity extends Entity {
        /** real space destination x coordinate */
        protected _dstX: number;
        /** real space destination y coordinate */
        protected _dstY: number;
        
        /** real space base movement speed; this should have no reason to change (it would be advisable to implement a speed multipler/modifier if a child needs variable movement speed) */
        protected _spd: number;
        /** real space movement direction (in **degrees**) */
        protected _th: number;
        /** current real space velocity x component; this changes based on direction the entity is facing and current destination */
        protected _vx: number = 0;
        /** current real space velocity y component; this changes based on direction the entity is facing and current destination */
        protected _vy: number = 0;

        /**
         * An Entity that's able to move
         */
        constructor(props: MovingEntityProps) {
                super(props);

                this._dstX = props.x;
                this._dstY = props.y;
                
                this._spd = props.speed;
                this._th = props.theta;
        }

        /** get current real space velocity x component */
        public get vx(): number { return this._vx; }
        /** get current real space velocity y component */
        public get vy(): number { return this._vy; }
}
