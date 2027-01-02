/** game asset configs; mostly for asset loader only */
export const ASSET_CFG = {
        ASSET_LOAD_MAX_RETRIES: 5,

        // asset files recognition
        IMG_ASSET_EXT: [ ".png", ".svg", ".webp" ],
        IMG_ASSET_PREFIX: "img_",
        AUD_ASSET_EXT: [ ".wav", ".mp3", ".ogg", ".flac" ],
        AUD_ASSET_PREFIX: "aud_",
        VID_ASSET_EXT: [ ".mp4", ".mkv", ".webm" ],
        VID_ASSET_PREFIX: "vid_"
} as const;
