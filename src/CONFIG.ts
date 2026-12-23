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

		// particles
		SMOKE: { LIFE: 100, RISE_SPEED: 0.004, RISE_VARIATION: 0.002 },
	STEAM: { LIFE: 20, LAYER: 10, RISE_SPEED: 0.002, SPREAD: 0.002 },

        // control
        TPS: 20

} as const;
