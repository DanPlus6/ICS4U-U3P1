export const REN_CFG = {
        CANVAS_ID: 'game-canvas',

        // render layering/z-index config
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

        // sprites config
        // format: sprite-set name -> number of sprites (assets/<name>/<name>_<i>.png) */
        SPRITES: {
                steak: 9,
                campfire: 1,
                campfire_flame: 4
        }
} as const;
