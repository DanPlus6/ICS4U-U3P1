/** simulation layer configs */
export const SIM_CONFIG = {
        // dimensions of game elements
        // # TODO: move all data from src/dimensionsConfigNotes.md to here
        SPATIAL_CELL_WIDTH: 1/48, // raw: 40px/1920px
        SPATIAL_CELL_HEIGHT: 5/233, // raw: 20px/932px

        // managers
        TPS: 20
} as const;
