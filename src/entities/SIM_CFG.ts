/** simulation layer configs */
export const SIM_CFG = {
        // dimensions of game elements
        // # TODO: move all data from src/dimensionsConfigNotes.md to here
        SPATIAL_CELL_WIDTH: 1/48, // raw: 40px/1920px
        SPATIAL_CELL_HEIGHT: 5/233, // raw: 20px/932px

        // particles
        SMOKE: { LIFE: 100, RISE_SPEED: 0.004, RISE_VARIATION: 0.002 },
        STEAM: { LIFE: 20, LAYER: 10, RISE_SPEED: 0.002, SPREAD: 0.002 },
} as const;
