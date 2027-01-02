/** render layer configs */
export const REN_CFG = {
        // render manager
        CANVAS_ID: "game-canvas",

        // asset loader
        ASSET_LOAD_MAX_RETRIES: 5,
        IMG_ASSET_EXTENSIONS: [ ".png", ".svg", ".webp" ],
        IMG_ASSET_PREFIX: "img_",
        AUDIO_ASSET_EXTENSIONS: [ ".wav", ".mp3", ".ogg", ".flac" ],
        AUDIO_ASSET_PREFIX: "aud_",
        VIDEO_ASSET_EXTENSIONS: [ ".mp4", ".mkv", ".webm" ],
        VIDEO_ASSET_PREFIX: "vid_",

        // render layering/z-index config
        TOGGLEABLE_UI_Z_IDX: 100,
        NOTIFICATION_Z_IDX: 150,
        BACKGROUND_Z_IDX: 2,
        UI_Z_IDX: 4,
        ENTITY_DEFAULT_Z_IDX: 5,
        BLOCK_Z_IDX: 6,
        FOOD_Z_IDX: 8,
        PARTICLE_Z_IDX: 10,
        ITEM_Z_IDX: 12,
        TOOL_Z_IDX: 12,

        // sprites config
        // format: sprite-set name -> number of sprites (assets/<name>/<name>_<i>.png) */
        SPRITES: {
                steak: 9,
                campfire: 1,
                campfire_flame: 4
        }
} as const;
