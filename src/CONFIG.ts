export const CONFIG = {
        // ======== rendering ========
        CANVAS_ID: 'game-canvas',

	// ======== assets ========
	/** sprite-set name -> number of sprites (assets/<name>/<name>_<i>.png) */
	SPRITES: {
		steak: 9,
		campfire: 1,
		campfire_flame: 4,
		smoke: 1,
		cooking: 9,
	},

        // ======== objects ========
        SPATIAL_CELL_WIDTH: 1/48, // 40px/1920px
        SPATIAL_CELL_HEIGHT: 5/233, // 20px/932px

        // control
        TPS: 20

} as const;
