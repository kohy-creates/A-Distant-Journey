StartupEvents.registry('fluid', event => {
	const vineryWines = {
		'vinery:noir_wine': 0x1C193B,
		'vinery:red_wine': 0xB8273B,
		'vinery:strad_wine': 0x362624,
		'vinery:cherry_wine': 0x7D100F,
		'vinery:cristel_wine': 0xEB7C7C,
		'vinery:lilitu_wine': 0xA42838,
		'vinery:jo_special_mixture': 0xE62C3C,
		'vinery:bolvar_wine': 0xE35E5E,
		'vinery:chorus_wine': 0xAF1FBF,
		'vinery:magnetic_wine': 0x641F32,
		'vinery:stal_wine': 0xDF2424,
		'vinery:chenet_wine': 0xB54646,
		'vinery:bottle_mojang_noir': [0x4A444C, true],
		'nethervinery:blazewine_pinot': [0xF25523, true],
		'nethervinery:netherite_nectar': [0xDA1D2B, true],
		'nethervinery:lava_fizz': [0xC42200, true],
		'vinery:mellohi_wine': 0x9FB589,
		'vinery:glowing_wine': 0xFCCF54,
		'vinery:solaris_wine': 0xCEAE57,
		'vinery:creepers_crush': [0xC5E755, true],
		'vinery:kelp_cider': 0x4AF6A8,
		'vinery:eiswein': 0x82D7FC,
		'vinery:aegis_wine': 0xEBD382,
		'vinery:villagers_fright': [0x8F96AE, true],
		'vinery:clark_wine': 0xA7A7A7,
		'vinery:jellie_wine': 0xDB7786,
		'vinery:apple_cider': 0xD1AD75,
		'vinery:apple_wine': 0xD6D375,
		'nethervinery:ghastly_grenache': [0x28BE92, true],
		'nethervinery:nether_fizz': [0xC86EC5, true],

		'vinery:red_grapejuice': 0x412345,
		'vinery:white_grapejuice': 0x6A8268,
		'vinery:red_taiga_grapejuice': 0x412345,
		'vinery:white_taiga_grapejuice': 0x6A8268,
		'vinery:red_jungle_grapejuice': 0x46144A,
		'vinery:white_jungle_grapejuice': 0x1B714D,
		'vinery:red_savanna_grapejuice': 0x5C316F,
		'vinery:white_savanna_grapejuice': 0x668056,
		'nethervinery:crimson_grapejuice': [0xBD0645, true],
		'nethervinery:warped_grapejuice': [0x208B87, true],

		'beachparty:coconut_cocktail': 0xD7EEB4,
		'beachparty:sweetberries_cocktail': 0xC21C41,
		'beachparty:cocoa_cocktail': 0xEC7A42,
		'beachparty:pumpkin_cocktail': 0xFCBE83,
		'beachparty:melon_cocktail': 0xE6381F,
		'beachparty:honey_cocktail': 0xFC8F16,
	};

	let fluidDisplayJson = {};

	for (const [wine, color] of Object.entries(vineryWines)) {
		let id = wine.split(':')[1];
		let col = color;
		if (Array.isArray(color)) {
			col = color[0];
		}

		/** @type {Internal.FluidBuilder_} */
		let builder = event.create(id)
			.bucketColor(0x00FFFF)
			.displayName(global.toTitleCase(global.textReplaceAll(id, '_', ' ')))
			.noBucket()
			.noBlock();

		if (Array.isArray(color) && color[1]) {
			builder.thickTexture(col);
		}
		else {
			builder.thinTexture(col);
		}

		fluidDisplayJson[`kubejs:${id}`] = wine;
	}

	JsonIO.write('kubejs/assets/adj/brewinandchewin/fluid_item_displays/kubejs.json', fluidDisplayJson);

	event.create('dimensional_juice')
		.viscosity(3000)
		.density(3000)
		.thickTexture(0x65219E)
		.bucketColor(0x65219E)
		.displayName('Dimensional Juice');

	event.create('nullium')
		.stillTexture('kubejs:block/nullium')
		.flowingTexture('kubejs:block/nullium')
		.displayName('Nullium');

	/*
	let legacyWater = event.create('legacy/water')
		.translucent()
		.stillTexture('kubejs:block/legacy/water_still')
		.flowingTexture('kubejs:block/legacy/water_flow')
		.bucketColor(0x354FF4)
		.displayName('Legacy Water')
		.tag('water');
	legacyWater.createAttributes()
		.overlayTexture(global.resourceLocation('kubejs:block/legacy/water_overlay'))
		.convertToSource(true);
	*/
});
