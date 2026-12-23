StartupEvents.postInit(event => {
	if (Platform.isClientEnvironment()) {
		JsonIO.write('kubejs/assets/kubejs/lang/en_us.json', global.lang);

		// Not really a lang file, but also handled here for convenience
		JsonIO.write('kubejs/assets/curio_tooltips.json', global.curioTooltips);
	}

	// Not needed anymore
	// At least it frees up like a kilobyte of memory lmao
	global.lang = {};
	global.curioTooltips = {};
});
