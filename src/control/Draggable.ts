/** contract for a draggable (dimensioned) game element */
export interface Draggable {
        /** callback when game element starts dragging (is clicked) */
        startDrag(): void;

        /** callback when game element stops dragging (is released) */
        stopDrag(): void;
}
