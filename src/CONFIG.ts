export const CONFIG = {
        // view-layer
        CANVAS_ID: 'game-canvas',

        // render layer config
        TOGGLEABLE_UI_Z_INDEX: 100,
        NOTIFICATION_Z_INDEX: 150,
        BACKGROUND_Z_INDEX: 2,
        UI_Z_INDEX: 4,
        ENTITY_DEFAULT_Z_INDEX: 5,
        BLOCK_Z_INDEX: 6,
        FOOD_Z_INDEX: 8,
        PARTICLE_Z_INDEX: 10,
        ITEM_Z_INDEX: 12,
        TOOL_Z_INDEX: 12,

        // dimensions of game elements
        // # TODO: move all data from src/dimensionsConfigNotes.md to here
        SPATIAL_CELL_WIDTH: 1/48, // raw: 40px/1920px
        SPATIAL_CELL_HEIGHT: 5/233, // raw: 20px/932px

        // managers
        TPS: 20

        // # TODO: separate configs for managers, view layer, and render layer
        // (maybe even separate layering and dimension configs)
} as const;
