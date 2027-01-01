import type { GameElement, GameElProps } from '../core/GameElement.ts';

/** a renderable game element's minimum construction properties */
export interface RenProps extends GameElProps {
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

/** contract for neccesary data and methods exposed for a renderable game element */
export interface Renderable extends GameElement {
        /** rendered element x coordinate */
        get rx(): number;
        /** rendered element y coordinate */
        get ry(): number;

        /** rendered element width */
        get rw(): number;
        /** rendered element height */
        get rh(): number;
        /** rendered element/sprite rotation angle in **degrees** */
        get rRot(): number;

        /** rendered element color RGBA red value (0-255) */
        get rcR(): number;
        /** rendered element color RGBA green value (0-255) */
        get rcG(): number;
        /** rendered element color RGBA blue value (0-255) */
        get rcB(): number;
        /** rendered element RGBA alpha/opacity value (0.0-1.0) */
        get rcA(): number;
        
        /** render priority (similar to CSS z-index) */
        get rzIdx(): number;
}
