StartupEvents.postInit(event => Utils.runAsync(() => {

	// No need to run this on dedicated servers
	// Idk how much of an optimization that is, but it's always something
	if (!Platform.isClientEnvironment()) return;
	// Other order overwrites
	const EMIEdit = [
		// Note to self: the pattern is [ITEM, TO_PLACE_AFTER]
		['kubejs:eye_of_verdant_bloom', 'structure_gel:building_tool'],

		["minecraft:furnace", "alloy_forgery:cracked_stone_bricks_forge_controller"],
		["alloy_forgery:cracked_stone_bricks_forge_controller", "alloy_forgery:cracked_deepslate_bricks_forge_controller"],
		["alloy_forgery:cracked_deepslate_bricks_forge_controller", "alloy_forgery:nether_bricks_forge_controller"],
		["alloy_forgery:nether_bricks_forge_controller", "alloy_forgery:adamantite_forge_casing_forge_controller"],
		["alloy_forgery:adamantite_forge_casing_forge_controller", "alloy_forgery:ender_forge_casing_forge_controller"],

		["alloy_forgery:ender_forge_casing_forge_controller", "adj:ender_forge_casing"],
		["alloy_forgery:adamantite_forge_casing_forge_controller", "adj:adamantite_forge_casing"],

		["minecraft:furnace", "quark:deepslate_furnace"],
		["quark:deepslate_furnace", "quark:blackstone_furnace"],

		["minecraft:leather", "minecraft:bundle"],
		["minecraft:string", "minecraft:fishing_rod"],

		["galosphere:sterling_boots", "minecraft:iron_helmet"],
		["minecraft:iron_helmet", "minecraft:iron_chestplate"],
		["minecraft:iron_chestplate", "minecraft:iron_leggings"],
		["minecraft:iron_leggings", "minecraft:iron_boots"],
		["sortilege:lapis_shield", "minecraft:leather_helmet"],
		["minecraft:leather_helmet", "minecraft:leather_chestplate"],
		["minecraft:leather_chestplate", "minecraft:leather_leggings"],
		["minecraft:leather_leggings", "minecraft:leather_boots"],

		["quark:glowing_glass_item_frame", "minecraft:painting"],
		["minecraft:ender_chest", "ender_storage:ender_chest"],
		["ender_storage:ender_chest", "ender_storage:ender_tank"],
		["ender_storage:ender_tank", "ender_storage:pouch"],
		["minecraft:spore_blossom", "ars_elemental:spore_blossom_up"],
		["enchantinginfuser:enchanting_infuser", "kubejs:enchanters_guide"],
		["minecraft:firework_rocket{Fireworks:{Flight:3b}}", "witherstormmod:firework_bundle"],
		["enchantinginfuser:advanced_enchanting_infuser", "sortilege:limitite"],
		["minecraft:armor_stand", "dummmmmmy:target_dummy"],

		['ars_nouveau:greater_experience_gem', 'create:experience_block'],

		['botania:rune_air', 'botania:rune_mana'],
		['botania:rune_mana', 'botanicadds:rune_tp'],
		['botanicadds:rune_tp', 'botanicadds:rune_energy'],
		['botanicadds:rune_energy', 'kubejs:rune_life'],

		['create:rotation_speed_controller', 'create:creative_motor'],
		['minecraft:hopper', 'goldenhopper:golden_hopper'],

		['quark:paper_wall_big', 'quark:paper_wall_sakura'],
		['quark:paper_wall_sakura', 'redeco:paper_door'],
		['redeco:paper_door', 'redeco:paper_trapdoor'],

		['create:item_vault', 'functionalstorage:oak_1'],
		['functionalstorage:oak_1', 'functionalstorage:oak_2'],
		['functionalstorage:oak_2', 'functionalstorage:oak_4'],
		['functionalstorage:oak_4', 'functionalstorage:compacting_drawer'],
		['functionalstorage:compacting_drawer', 'functionalstorage:storage_controller'],
		['functionalstorage:storage_controller', 'functionalstorage:controller_extension'],
		['functionalstorage:controller_extension', 'functionalstorage:linking_tool'],
		['functionalstorage:linking_tool', 'functionalstorage:configuration_tool'],
		['functionalstorage:configuration_tool', 'functionalstorage:puller_upgrade'],
		['functionalstorage:puller_upgrade', 'functionalstorage:pusher_upgrade'],
		['functionalstorage:pusher_upgrade', 'functionalstorage:collector_upgrade'],
		['functionalstorage:collector_upgrade', 'functionalstorage:copper_upgrade'],
		['functionalstorage:copper_upgrade', 'functionalstorage:void_upgrade'],
		['functionalstorage:void_upgrade', 'functionalstorage:redstone_upgrade'],
	];

	// Detect available materials
	let woodTypes = [],
		musicDiscs = [],
		flagList = [],
		candles = [],
		verticalSlabs = [],
		potterySherds = [],
		bannerPatterns = [],
		smithingTemplates = [],
		spawnEggs = [],
		archwoodLogs = [],
		mcdwItems = [],
		trappedChests = [],
		chestBoats = [],
		minecarts = [],
		rails = [];

	const ignoredWoodTypes = [
		'botania:mossy_livingwood',
		'botania:mossy_dreamwood',
		'botania:shimmerwood',
		'twilight_forest:mangrove',
		'evilcraft:reinforced_undead',

		'twilightforest:sorting',
		'twilightforest:mining',
		'twilightforest:transformation',
		'twilightforest:time',
		'evilcraft:undead',
		'cataclysm:chorus',
		'quark:trumpet',
		'gardens_of_the_dead:whistlecane',
		'alexscaves:thornwood',
		'alexscaves:pewen',
		'betterarcheology:rotten',
		'mynethersdelight:powdery',
		'netherexp:smokestalk',
		'window_box:chthonic_yew',
	];

	global.getAllRegistryIds('ITEMS').forEach(id => {
		if (global.isItemDisabled(id)) return;
		if (id.includes('_planks') && !id.includes('_planks_') && !id.includes('vertical')) {
			const type = id.replace('_planks', '');
			if (!ignoredWoodTypes.includes(type)) {
				woodTypes.push(type);
			};
		}
		else if (id.includes('music_disc') || id.includes('record')) {
			musicDiscs.push(id);
		}
		else if (id.includes('flag')) {
			flagList.push(id);
		}
		else if (id.includes('candle') && !id.includes('holder')) {
			candles.push(id)
		}
		else if (id.includes('v_slab_compat')) {
			verticalSlabs.push(id)
		}
		else if (id.includes('sherd')) {
			potterySherds.push(id)
		}
		else if (id.includes('banner_pattern')) {
			bannerPatterns.push(id);
		}
		else if (id.includes('smithing_template')) {
			smithingTemplates.push(id);
		}
		else if (id.includes('archwood_log') && !id.includes('stripped')) {
			archwoodLogs.push(id);
			archwoodLogs.sort();
		}
		else if (id.includes('spawn_egg') || id.endsWith('_se')) {
			spawnEggs.push(id)
		}
		else if (id.includes('mcdw:')) {
			mcdwItems.push(id);
		}
		else if (id.includes('chest_boat') || id.includes('chest_raft')) {
			chestBoats.push(id);
		}
		else if (id.includes('trapped_chest')) {
			trappedChests.push(id);
		}
		else if (id.includes('minecart')) {
			minecarts.push(id);
		}
		else if (id.endsWith('_rail') || id.endsWith(':rail')) {
			rails.push(id);
		}
	});

	// Ordered woodset item structure
	const woodsetOrder = [
		'log',
		'block',
		'stem',
		'wood',
		'hyphae',
		'quark:post',
		'stripped_X_log',
		'stripped_X_block',
		'stripped_X_stem',
		'stripped_X_wood',
		'stripped_X_hyphae',
		'quark:stripped_X_post',
		'planks',
		'mosaic',
		'mctb:crafting_table',
		'bookshelf',
		'quark:bookshelf',
		'another_furniture:bench',
		'another_furniture:chair',
		'beachparty:chair',
		'another_furniture:table',
		'beachparty:table',
		'another_furniture:drawer',
		'chest',
		'quark:chest',
		'farmersdelight:cabinet',
		'alexscavesdelight:cabinet',
		'twilightdelight:cabinet',
		'beachparty:cabinet',
		'stairs',
		'mosaic_stairs',
		'slab',
		'planks_slab',
		'mosaic_slab',
		'quark:vertical_slab',
		'quark:mosaic_vertical_slab',
		'quark:planks_vertical_slab',
		'suppsquared:item_shelf',
		'another_furniture:shelf',
		'fence',
		'fence_gate',
		'twilightforest:banister',
		'door',
		'trapdoor',
		'ladder',
		'quark:ladder',
		'pressure_plate',
		'button',
		'sign',
		'supplementaries:sign_post',
		'hanging_sign',
		'another_furniture:shutter',
		'another_furniture:flower_box',
		'boat',
		'raft',
	];

	// Woodset appearance order
	const woodTypeOrder = [
		'minecraft:oak',
		'minecraft:birch',
		'minecraft:spruce',
		'minecraft:jungle',
		'minecraft:acacia',
		'minecraft:dark_oak',
		'minecraft:vangrove',
		'minecraft:cherry',
		'minecraft:bamboo',
		'beachparty:palm',
		'botania:livingwood',
		'botania:dreamwood',
		'window_box:alfthorne',
		'ars_nouveau:archwood',
		'evilcraft:undead',
		'quark:azalea',
		'alexscaves:thornwood',
		'alexscaves:pewen',
		'quark:blossom',
		'quark:ancient',
		'upgrade_aquatic:driftwood',
		'betterarcheology:rotten',
		'born_in_chaos_v1:scorched',
		'upgrade_aquatic:river',
		'minecraft:crimson',
		'minecraft:warped',
		'mynethersdelight:powdery',
		'netherexp:smokestalk',
		'gardens_of_the_dead:soulblight',
		'gardens_of_the_dead:whistlecane',
		'twilight_forest:twilight_oak',
		'twilight_forest:canopy',
		'twilight_forest:mangrove',
		'twilight_forest:dark',
		'twilight_forest:time',
		'twilight_forest:transformation',
		'twilight_forest:mining',
		'netherexp:claret',
		'aether:skyroot',
		'aether_redux:fieldsproot',
		'aether_redux:crystal',
		'aether_redux:glacia',
		'aether_redux:cloudcap',
		'aether_redux:blightwillow',
		'aether_redux:jellyshroom',
		'cataclysm:chorus',
		'phantasm:pream',
		'endergetic:poise',
		'witherstormmod:tainted',
	];
	const orderedWoodTypes = [];
	woodTypeOrder.forEach(type => {
		if (woodTypes.includes(type)) orderedWoodTypes.push(type);
	});
	woodTypes.forEach(type => {
		if (!orderedWoodTypes.includes(type)) orderedWoodTypes.push(type);
	});
	woodTypes = orderedWoodTypes;

	function createStackGroup(id, name, contents, exclusions, regexes, priority) {
		let group = {
			id: `adj:${id}`,
			type: 'remi:group',
			name: global.getOrDefault(name, global.toTitleCase(global.textReplaceAll(id, '_', ' '))),
			contents: global.getOrDefault(contents, []),
			exclusions: global.getOrDefault(exclusions, []),
			regexes: global.getOrDefault(regexes, []),
			priority: global.getOrDefault(priority, 0)
		};

		JsonIO.write(`config/remi/stack_groups/${id}.json`, group);
		console.info(`Created stack group: ${id} - ${name}`);
	}

	function createSingleItemStackGroup(id, name, itemId, priority) {
		createStackGroup(id, name, [{ type: 'item', id: itemId }], null, null, priority);
	}

	function everyComp(namespace) {
		switch (namespace) {
			case 'quark': return 'q';
			case 'redeco': return 'rd';
			case 'farmersdelight': return 'fd';
			case 'twilightforest': return 'tf';
			case 'another_furniture': return 'af';
			default: return namespace;
		}
	}

	// Datagen for some stuff begigs here
	for (let j = 0; j < flagList.length; j++) {
		let flag = flagList[j];
		let bannerID = `minecraft:${flag.replace('supplementaries:flag_', '')}_banner`;

		EMIEdit.push([bannerID, flag]);
	}

	function addOneAfterAnother(list, after, groupId, groupName) {
		let sortedList = list.sort();
		EMIEdit.push([after, sortedList[0]])
		if (groupId)
			createStackGroup(groupId, groupName, sortedList, null, null, 100);
	}
	addOneAfterAnother(musicDiscs, 'minecraft:jukebox', 'music_discs', 'Music Discs');
	addOneAfterAnother(potterySherds, 'minecraft:decorated_pot');
	addOneAfterAnother(bannerPatterns, 'minecraft:loom');
	addOneAfterAnother(smithingTemplates, 'minecraft:smithing_table', 'smithing_templates', 'Smithing Templates');
	addOneAfterAnother(spawnEggs, 'minecraft:spawner');
	addOneAfterAnother(rails, 'minecraft:hopper');
	addOneAfterAnother(minecarts, rails[rails.length - 1], 'minecarts', 'Minecarts');
	addOneAfterAnother(chestBoats, minecarts[minecarts.length - 1], 'chest_boats', 'Chest Boats');
	addOneAfterAnother(trappedChests, 'minecraft:tripwire_hook', 'trapped_chests', 'Trapped Chests');

	createStackGroup('flags', 'Flags', ['#supplementaries:flags']);
	EMIEdit.push(['minecraft:white_banner', 'supplementaries:white_flag']);

	createStackGroup('dye_baskets', 'Dye Baskets', null, null, ['dye_depot:.*dye_basket']);
	createStackGroup('bedrolls', 'Bedrolls', ['#upgrade_aquatic:bedrolls']);
	createStackGroup('stools', 'Stools', ['#another_furniture:stools']);
	createStackGroup('sofas', 'Sofas', ['#another_furniture:sofas']);
	createStackGroup('cave_paintings', 'Cave Paintings', ['#alexscaves:cave_paintings']);
	createStackGroup('azure_seastone_murals', 'Azure Seastone Murals', null, null, ['cataclysm:azure_seastone_mural.*']);
	createStackGroup('tall_stools', 'Tall Stools', ['#another_furniture:tall_stools']);
	createStackGroup('lamps', 'Lamps', ['#another_furniture:lamps']);
	createStackGroup('curtains', 'Curtains', ['#another_furniture:curtains']);
	createStackGroup('radon_lamps', 'Radon Lamps', ['#alexscaves:radon_lamps']);
	createStackGroup('canvas_signs', 'Canvas Signs', ['#farmersdelight:canvas_signs']);
	createStackGroup('hanging_canvas_signs', 'Hanging Canvas Signs', ['#farmersdelight:hanging_canvas_signs']);
	createStackGroup('pet_beds', 'Pet Beds', null, null, ['(domesticationinnovation|dye_the_world):.*pet_bed.*']);
	createStackGroup('concrete_powders', 'Concrete Powders', ['#forge:concrete_powders']);
	createStackGroup('concrete', 'Concrete', ['#c:concrete']);
	createStackGroup('terracotta', 'Terracotta', ['#minecraft:terracotta']);
	createStackGroup('gold_candle_holders', 'Gold Candle Holders', null, null, [".*:.*gold_candle_holder"], 50);
	createStackGroup('candle_holders', 'Candle Holders', null, null, [".*:.*candle_holder"]);
	createStackGroup('candles', 'Candles', ['#candles']);
	createStackGroup('tall_candles', 'Tall Candles', ['#waxed:tall_candles']);
	createStackGroup('shulker_boxes', 'Shulker Boxes', ['#forge:shulker_boxes']);
	createStackGroup('sweaters', null, ['#etcetera:sweaters']);
	createStackGroup('hats', null, ['#etcetera:hats']);
	createStackGroup('wax_blocks', 'Wax Blocks', null, null, [".*:.*wax_block$"]);
	createStackGroup('wax_pillars', 'Wax Pillars', null, null, [".*:.*wax_pillar$"]);
	createStackGroup('wallpapers', 'Wallpapers', ['#wallpapers:wallpaper_blocks']);
	createStackGroup('crystal_lamps', 'Crystal Lamps', ['#quark:crystal_lamps']);
	createStackGroup('wallpapers', 'Wallpapers', ['#wallpapers:wallpaper_blocks']);

	createStackGroup('indigo_corundum', null, null, null, ["quark:.*indigo_corundum.*"]);
	createStackGroup('orange_corundum', null, null, null, ["quark:.*orange_corundum.*"]);
	createStackGroup('yellow_corundum', null, null, null, ["quark:.*yellow_corundum.*"]);
	createStackGroup('blue_corundum', null, null, null, ["quark:.*blue_corundum.*"]);
	createStackGroup('red_corundum', null, null, null, ["quark:.*red_corundum.*"]);
	createStackGroup('violet_corundum', null, null, null, ["quark:.*violet_corundum.*"]);
	createStackGroup('black_corundum', null, null, null, ["quark:.*black_corundum.*"]);
	createStackGroup('white_corundum', null, null, null, ["quark:.*white_corundum.*"]);
	createStackGroup('green_corundum', null, null, null, ["quark:.*green_corundum.*"]);

	createStackGroup('decorated_pots', 'Decorated Pots', null, null, [".*decorated_pot$"]);
	createStackGroup('bolloom_balloons', 'Bolloom Balloons', null, null, ["endergetic:.*bolloom_balloon$"]);

	createStackGroup('botania_mystical_flowers', 'Mystical Flowers', ['#botania:mystical_flowers'], null, null, 100);
	createStackGroup('botania_generating_flowers', 'Generating Flowers', ['#botania:generating_special_flowers'], null, null, 150);
	createStackGroup('botania_functional_flowers', 'Functional Flowers', ['#botania:functional_special_flowers'], null, null, 150);
	createStackGroup('botania_glimmering_flowers', 'Glimmering Flowers', null, null, ["botania:.*shiny_flower$"], 150);
	createStackGroup('botania_generating_floating_flowers', 'Floating Generating Flowers', ['#botania:generating_floating_flowers'], null, null, 250);
	createStackGroup('botania_functional_floating_flowers', 'Floating Functional Flowers', ['#botania:functional_floating_flowers'], null, null, 250);
	createStackGroup('botania_floating_flowers', 'Floating Flowers', ['#botania:floating_flowers'], null, null, 200);

	createStackGroup('runes', 'Runes', ['#botania:runes']);
	createStackGroup('cushions', 'Cushions', null, null, ["cushionbackport:.*"], null, null, 150);
	createStackGroup('blahah', 'Blahaj Plushies', ['#just_blahaj:haj']);
	createStackGroup('truffalo_tufts', 'Truffalo Tufts', ['#antarchy:']);

	createStackGroup('adj_neon_blocks', 'Neon Blocks', ['#adj:neon_block']);
	createStackGroup('adj_asphalt', 'Asphalt', ['#adj:asphalt']);
	createStackGroup('adj_ore_dusts', 'Ore Dusts', ['#adj:ore_dusts']);

	createStackGroup('spore_blossoms', 'Spore Blossoms', ['spore_blossom', 'ars_elemental:spore_blossom_up']);
	createStackGroup('dead_corals', 'Dead Corals', null, null, [".*:.*dead_.*coral"], 25);
	createStackGroup('dead_coral_fans', 'Dead Coral Fans', null, null, [".*:.*dead_.*coral_fan"], 50);
	createStackGroup('dead_coral_blocks', 'Dead Coral Blocks', null, null, [".*:.*dead_.*coral_block"], 100);

	createStackGroup('ghast_harnesses', 'Ghast Harnesses', null, null, ["dried_ghsat:.*harness"]);
	createStackGroup('wallpaper_rolls', 'Wallpaper Rolls', ['#wallpapers:wallpaper_rolls']);
	createStackGroup('wallpaper_skirting_boards', 'Wallpaper Skirting Boards', ['#wallpapers:skirting_boards']);
	createStackGroup('network_cables', 'Network Cables', ['#morered:network_cables']);
	createStackGroup('entity_water_buckets', 'Buckets with Mobs', ['#c:entity_water_buckets']);
	createStackGroup('fishes', 'Fishes', ['#fishes']);
	createStackGroup('sacks', 'Sacks', ['#supplementaries:sacks']);
	createStackGroup('awnings', 'Awnings', ['#supplementaries:awnings']);
	createStackGroup('presents', 'Presents', ['#supplementaries:presents']);
	createStackGroup('trapped_presents', 'Trapped Presents', ['#supplementaries:trapped_presents']);
	createStackGroup('rock_candies', 'Rock Candies', ['#alexscaves:rock_candies']);
	createStackGroup('sharestones', 'Sharestones', ['#waystones:sharestones']);
	createStackGroup('gargoyle_statues', 'Gargoyle Statues', null, null, ['netherexp:.*gargoyle_statue']);

	Color.DYE.forEach(c => {
		let concrete = `${global.ifDyeDepot(c, 'dye_depot', 'minecraft')}:${c}_concrete`;
		EMIEdit.push([concrete, `kubejs:${c}_concrete_stairs`]);
		EMIEdit.push([`kubejs:${c}_concrete_stairs`, `kubejs:${c}_concrete_slab`]);
		EMIEdit.push([`kubejs:${c}_concrete_slab`, global.getVerticalSlab(`kubejs:${c}_concrete_slab`)]);

		let wool = `${global.ifDyeDepot(c, 'dye_depot', 'minecraft')}:${c}_wool`;
		EMIEdit.push([wool, `kubejs:${c}_wool_stairs`]);
		EMIEdit.push([`kubejs:${c}_wool_stairs`, `kubejs:${c}_wool_slab`]);
		EMIEdit.push([`kubejs:${c}_wool_slab`, global.getVerticalSlab(`kubejs:${c}_wool_slab`)]);

		createStackGroup(`adj_${c}_tiles`, `${global.toTitleCase(c)} Tiles`, [
			`kubejs:${c}_tiles`,
			`kubejs:${c}_tiles_stairs`,
			`kubejs:${c}_tiles_slab`,
			global.getVerticalSlab(`kubejs:${c}_tiles_slab`),
			`kubejs:${c}_tiles_wall`,
		]);

		createStackGroup(`adj_${c}_stone_bricks`, `${global.toTitleCase(c)} Stone Bricks`, [
			`kubejs:${c}_stone_bricks`,
			`kubejs:${c}_stone_bricks_stairs`,
			`kubejs:${c}_stone_bricks_slab`,
			global.getVerticalSlab(`kubejs:${c}_stone_bricks_slab`),
			`kubejs:${c}_stone_bricks_wall`,
		]);
	});

	candles.forEach(candle => {
		if (candle === 'minecraft:candle') {
			EMIEdit.push([candle, 'supplementaries:candle_holder']);
			EMIEdit.push(['supplementaries:candle_holder', 'suppsquared:gold_candle_holder']);
		}
		else {
			let color = candle.replace('minecraft:', '').replace('_candle', '');

			let holder = `supplementaries:candle_holder_${color}`,
				goldenHolder = `suppsquared:gold_candle_holder_${color}`;

			EMIEdit.push([candle, holder]);
			EMIEdit.push([holder, goldenHolder]);
		}
	});

	// Build item order chain for each wood type
	let latestAddedCache = "minecraft:oak_log";

	function pushPredefined(itemID) {
		EMIEdit.push([latestAddedCache, itemID]);
		latestAddedCache = itemID;
	}

	for (let j = 0; j < woodTypes.length; j++) {
		let woodType = woodTypes[j];
		let woodTypeSplit = woodType.split(':');
		let typeNamespace = woodTypeSplit[0]; // e.g. "minecraft" or "biomesoplenty"
		let typeName = woodTypeSplit[1];      // e.g. "oak"

		let items = [];
		for (let i = 0; i < woodsetOrder.length; i++) {
			if (furnitureType === 'log' && woodType != 'minecraft:oak') {
				pushPredefined(`${typeNamespace}:${typeName}_log`);
			}
			let furnitureType = woodsetOrder[i];

			switch (woodType) {
				case 'minecraft:oak': {
					switch (furnitureType) {
						case 'quark:bookshelf':
							items.push('minecraft:bookshelf');
							continue;
						case 'quark:ladder':
							items.push('minecraft:ladder');
							continue;
						case 'suppsquared:item_shelf':
							items.push('supplementaries:item_shelf');
							continue;
						case 'mctb:crafting_table':
							items.push('minecraft:crafting_table');
							continue;
					}
					break;
				}
				case 'upgrade_aquatic:driftwood': {
					switch (furnitureType) {
						case 'wood':
							items.push('upgrade_aquatic:driftwood');
							continue;
						case 'stripped_X_wood':
							items.push('upgrade_aquatic:stripped_driftwood');
							continue;
					}
				}
				case 'minecraft:mangrove': {
					switch (furnitureType) {
						case 'quark:chest':
							items.push('quark:mangrove_chest');
							continue;
						case 'twilightforest:banister':
							items.push('twilightforest:vangrove_banister');
							continue;
						case 'farmersdelight:cabinet':
						case 'twilightdelight:cabinet': {
							continue;
						}
					}
				}
				case 'twilightforest:mangrove': {
					switch (furnitureType) {
						case 'mctb:crafting_table':
							items.push('mctb:twilight_mangrove_crafting_table');
							continue;
						case 'suppsquared:item_shelf':
						case 'farmersdelight:cabinet': {
							continue;
						}
					}
				}
			}

			// Replace _X_ placeholder with actual wood type (e.g. "oak")
			if (furnitureType.includes('_X_')) {
				furnitureType = furnitureType.replace('_X_', `_${typeName}_`);
			}

			let itemID = null;

			if (furnitureType.includes(':')) {
				let [ns, path] = furnitureType.split(':');

				// If the entry already includes the actual wood type name (after _X_ replacement),
				// we should try that exact string first
				if (path.includes(typeName)) {
					itemID = `${ns}:${path}`;
					if (!Item.exists(itemID)) {
						// fallback: everycomp variant
						itemID = `everycomp:${everyComp(ns)}/${typeNamespace}/${path}`;
					}
				} else if (ns === 'supplementaries' || ns === 'suppsquared') {
					itemID = `${ns}:${path}_${typeName}`;
					if (!Item.exists(itemID)) {
						itemID = `${ns}:${typeNamespace}/${path}_${typeName}`;
					}
				} else {
					itemID = `${ns}:${typeName}_${path}`;
					if (!Item.exists(itemID)) {
						if (furnitureType === 'quark:vertical_slab') {
							itemID = `v_slab_compat:${typeNamespace}/${typeName}_${path}`;
						} else {
							itemID = `everycomp:${everyComp(ns)}/${typeNamespace}/${typeName}_${path}`;
						}
					}
				}
			} else {
				// non-namespaced entries, decide how to construct id:
				// If furnitureType already contains the typeName (e.g. "stripped_oak_log"),
				// then the correct id is "namespace:furnitureType" (e.g. "minecraft:stripped_oak_log")
				if (furnitureType.startsWith(`${typeName}_`) || furnitureType.endsWith(`_${typeName}`)) {
					itemID = `${typeNamespace}:${furnitureType}`;
				} else {
					itemID = `${woodType}_${furnitureType}`;
					if (!Item.exists(itemID)) {
						itemID = `${woodType}_planks_${furnitureType}`;
					}
				}
			}

			if (!itemID || !Item.exists(itemID) || global.isItemDisabled(itemID)) continue;
			items.push(itemID);
		}

		createStackGroup(`${typeNamespace}_${typeName}_woodset`, `${global.toTitleCase(typeName)} Woodset`, items, null, null, 1000);
	}

	let addAfter = "mythicmetals:celestium_elytra";
	for (let item of mcdwItems.sort()) {
		EMIEdit.push([addAfter, item]);
		addAfter = item;
	}

	verticalSlabs.forEach(vSlab => {
		for (let e = 0; e < EMIEdit.length; e++) {
			let entry = EMIEdit[e];
			if (entry[1] === vSlab) return;
		}

		let slab = vSlab.replace('v_slab_compat:', '').replace('_vertical', '').split('/');
		EMIEdit.push([`${slab[0]}:${slab[1]}`, vSlab]);
	});

	// Build EMI JSON
	let edit = {
		removed: [
			'item:minecraft:enchanted_book',
			'item:minecraft:suspicious_stew',
			'item:minecraft:lingering_potion',
			'item:minecraft:splash_potion',
			'item:minecraft:tipped_arrow',
			'item:alexscaves:jelly_bean',
			'item:mythicmetals:tipped_runite_arrow',
			'item:chiselsandbits:block_bit',
			'item:netherexp:grenade_antidote',
			'item:netherexp:antidote',
			'item:supplementaries:bamboo_spikes_tipped',
		],
		added: [],
		filters: [
			'/minecraft:enchanted_book/',
			'/minecraft:suspicious_stew/',
			'/minecraft:lingering_potion/',
			'/minecraft:splash_potion/',
			'/minecraft:tipped_arrow/',
			'/mythicmetals:tipped_runite_arrow/',
			'/alexscaves:jelly_bean/',
			'/spawn_egg/',

			'/chiselsandbits:block_bit/',
			'/scholar:.*_written_book/',
			'/scholar:.*_writable_book/',
			'/netherexp:grenade_antidote/',
			'/netherexp:antidote/',
			'/supplementaries:bamboo_spikes_tipped/',
			'/quark:pathfinders_quill/',
			'/born_in_chaos_v1:tombstone.*/',
			'/evilcraft:dark_tank\\{Fluid\\:\\{Amount\\:.*\\,FluidName\\:.*\\}\\}/',
			'/(quark|lootr):lootr.*trapped_chest/',
			'/minecraft:painting\\{EntityTag\\:.*\\}/'
		]
	};

	function stack(id) {
		return `item:${id}`;
	}
	EMIEdit.forEach(([after, item]) => {
		edit.removed.push(stack(item));
		edit.added.push({ stack: stack(item), after: stack(after) });
		// edit.filters.push(`/${item.replace('/', '\\/')}/`);
	});
	global.blacklistedItemsArray.forEach(i => {
		edit.filters.push(`/${i}/`);
	});

	// // Add enchantment books
	/** @type {any} */
	const $EnchantmentsBegone = Java.loadClass('org.violetmoon.quark.content.experimental.module.EnchantmentsBegoneModule');
	const allEnchants = global.getAllRegistryObjects('ENCHANTMENTS');

	let books = [];
	for (let e = 0; e < allEnchants.length; e++) {
		/** @type {Internal.Enchantment_} */
		let enchant = allEnchants[e];
		if ($EnchantmentsBegone.shouldBegone(enchant)) continue;
		let book = `minecraft:enchanted_book{StoredEnchantments:[{id:"${enchant.getId()}", lvl:${enchant.getMaxLevel().toString().replace('.0', '')}s}]}`
		if (e == 0) {
			edit.added.push({ stack: stack(book), after: stack('enchantinginfuser:enchanting_infuser') });
		}
		books.push(book);
	}
	createStackGroup('enchanted_books', 'Enchanted Books', books);

	const allPotions = global.getAllRegistryObjects('POTIONS');
	allPotions.forEach(potion => {
		let id = global.getRegistryId('POTIONS', potion);
		let nbt = `{Potion:"${id}"}`;
		edit.removed.push(stack(`minecraft:potion${nbt}`));
		edit.removed.push(stack(`sortilege:antidote${nbt}`));
	});

	addAfter = 'minecraft:brewing_stand';
	for (let potion of Object.keys(global.potionRecipes)) {
		let p;
		if (potion.startsWith('item:')) {
			p = potion.replace('item:', '');
		}
		else {
			p = `minecraft:potion{Potion:"${potion}"}`;
		}
		edit.added.push({ stack: stack(p), after: stack(addAfter) });
		addAfter = p;
	}
	for (let potion of Object.keys(global.potionRecipes).filter(p => !p.startsWith('item:'))) {
		let p = `sortilege:antidote{Potion:"${potion}"}`;
		edit.added.push({ stack: stack(p), after: stack(addAfter) });
		addAfter = p;
	}

	JsonIO.write('kubejs/assets/emi/index/stacks/edit_item_order.json', edit);
}));
