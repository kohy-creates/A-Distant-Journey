ServerEvents.tags('block', tags => {

	tags.add('adj:stone', [
		"minecraft:andesite",
		"minecraft:diorite",
		"minecraft:granite",
		"minecraft:stone",
		"minecraft:deepslate",
		"minecraft:tuff",
		"minecraft:infested_stone",
		"minecraft:polished_andesite",
		"minecraft:polished_diorite",
		"minecraft:polished_granite",
		"minecraft:polished_deepslate",
		"minecraft:infested_deepslate",
		"quark:jasper",
		"quark:permafrost",
		"quark:shale",
		"quark:myalite",
		"quark:polished_jasper",
		"quark:polished_calcite",
		"quark:polished_shale",
		"quark:polished_myalite",
	]);

	tags.remove('minecraft:mineable/axe', [
		'summoningrituals:altar'
	]);

	tags.add('minecraft:mineable/pickaxe', [
		'summoningrituals:altar'
	]);

	tags.add('adj:alloy_forge', [
		'alloy_forgery:cracked_stone_bricks_forge_controller',
		'alloy_forgery:cracked_deepslate_bricks_forge_controller',
		'alloy_forgery:nether_bricks_forge_controller',
		'alloy_forgery:adamantite_forge_casing_forge_controller',
		'alloy_forgery:ender_forge_casing_forge_controller'
	]);

	tags.add('adj:alloy_forge_casing', [
		/adj\:.*casing/
	]);

	tags.remove('minecraft:mineable/axe', [
		/grass/,
		/fern/
	]);

	tags.remove('c:chests', [
		'evilcraft:blood_chest'
	]);

	// tags.removeAll('jumbofurnace:jumbofurnaceable');

	tags.removeAll('twilightforest:portal/fluid');
	tags.add('twilightforest:portal/fluid', [
		'supplementaries:lumisene'
	]);

	tags.add('alexsmobs:frostalker_fears', [
		'cataclysm:altar_of_fire'
	]);

	tags.add('cataclysm:ignis_can_destroy_cracked_block', [
		/.*\:cracked_.*/
	]);

	tags.add('twilightforest:trophies', [
		/trofers/
	]);

	tags.add('snowrealmagic:offset_y', [
		'adjblocks:twig',
		'adjblocks:pebble'
	]);

	tags.add('snowrealmagic:containables', [
		'adjblocks:twig',
		'adjblocks:pebble',
		/placeablemaxwell/,
	]);

	tags.add('botania:horn_of_the_covering_breakable', [
		'snowrealmagic:snow'
	]);

	tags.add('botania:horn_of_the_wild_breakable', [
		'adjblocks:twig'
	]);

	tags.add('snowrealmagic:cannot_accumulate_on', [
		/placeablemaxwell/
	]);

	const fluidloggableMap = {
		both: [],
		loggable: [
			'ars_nouveau:arcane_platform',
			'ars_nouveau:arcane_pedestal',
			'ars_nouveau:arcane_core',
			'ars_nouveau:imbuement_chamber',
			'ars_nouveau:arcane_platform',
			/mana_jar/,
			/ars.*sconce/,
			/spell_turret/,
			/ars.*sbed/,
			/ars.*relay/,
			'ars_nouveau:alteration_table',
			'ars_nouveau:alteration_table',
			'ars_nouveau:whirlisprig_flower',
			'supplementaries:urn',
			/botania:floating_/,
			/botanicadds:.*floating.*/,
			/windowbox:.*floating.*/,
			/botania:apothecary/,
			'botania:starfield',
			'botania:cocoon',
			/botania:.*pylon.*/,
			/botanicadds:.*pylon.*/,
			/botania:.*spreader.*/,
			'alexscaves:magnetic_light'
		],
		permeable: [],
	};
	tags.add('adj:fluidloggable', fluidloggableMap.both.concat(fluidloggableMap.loggable));
	tags.add('adj:fluid_permeable', fluidloggableMap.both.concat(fluidloggableMap.permeable));

	tags.add('base_stone_overworld', [
		'kubejs:cinnabar'
	]);

	tags.add('base_stone_overworld', [
		'botania:metamorphic_fungal_stone',
		'packed_mud',
		'quark:permafrost'
	]);

	tags.add('minecraft:stone_ore_replaceables', [
		'botania:metamorphic_fungal_stone',
		'packed_mud',
		'quark:permafrost'
	]);

	const palladiumTags = [
		'c:palladium_ingots',
		'c:palladium_ores',
		'c:raw_palladium_blocks',
		'c:raw_palladium_ores',
		'c:palladium_nuggets',
		'c:palladium_blocks',
		'forge:ores/palladium',
		'forge:raw_materials/palladium',
		'forge:ingots/palladium',
		'forge:nuggets/palladium',
		'forge:storage_blocks/raw_palladium',
	];
	palladiumTags.forEach(tag => tags.remove(tag, ['@galosphere']));

	tags.add('adj:silver_ores', [
		'galosphere:palladium_ore',
		'galosphere:deepslate_palladium_ore',
	]);

	tags.add('forge:ores/silver', [
		'galosphere:palladium_ore',
		'galosphere:deepslate_palladium_ore',
	]);

	tags.add('forge:ores/enderium_shard', [
		'majruszsdifficulty:enderium_shard_ore'
	]);

	tags.add('adj:crafting_tables', [
		'crafting_table',
		/^mctb:.*$/,
		/everycomp:mctb/
	]);

	tags.add('minecraft:climbable', [
		'#c:chains'
	]);

	tags.add('adj:legacy', [
		/kubejs:legacy\/.*/,
		/kubejs:legacy_.*/,
	]);

	tags.add('flowers', [
		'aether_redux:daggerbloom',
		'aether_redux:lumina',
		'aether_redux:spirolyctil',
		'aether_redux:brightshade',
		'aether_redux:iridia',
		'aether_redux:theratip',
		'aether_redux:zyatrix',
		'aether_redux:iridia',
		'aether_redux:xaelia_patch',
		'aether_redux:aurum',
		'aether_redux:lucky_clover',
		'aether_redux:flareblossom',
		'born_in_chaos_v1:marigolds',
		'kubejs:daybloom',
		'kubejs:moonglow',
		'kubejs:shiverthorn',
		'kubejs:blinkroot',
		'kubejs:deathweed',
		'kubejs:fireblossom',
		'kubejs:waterleaf',
		'kubejs:wild_daybloom',
		'kubejs:wild_moonglow',
		'kubejs:wild_shiverthorn',
		'kubejs:wild_blinkroot',
		'kubejs:wild_deathweed',
		'kubejs:wild_fireblossom',
		'kubejs:wild_waterleaf',
	]);

	tags.add('offgrid:can_offset', [
	]);

	tags.add('offgrid:can_overlay', [
		/another_furniture:.*flower_box/,
		/everycomp:af\/.*flower_box/,
		/.*:potted_/,
	]);

	tags.add('campfires', [
		'antarchy:dream_campfire'
	]);

	const auditory = {
		sand: [
			'antarchy:bluestone',
		],
		small_object: [],
		metal: [],
		gourd: [],
		clay_brick: [
			/rediscovered:.*large_brick/,
			/clayworks:chiseled_.*bricks/,
			/dye_the_world:.*shingle/,
			/quark:.*shingle/,
		],
		portal: [],
		ice: [],
		stone_brick: [
			/cataclysm:.*frosted_stone_brick/,
			/cataclysm:.*azure_seastone_brick/,
			/upgrade_aquatic:.*kelpy_stone_brick/,
			/ars.*:.*sourcestone.*brick/,
			/aether.*:.*holystone.*brick/,
			/kubejs:.*stone_bricks/,
			/v_slab_compat:kubejs\/.*stone_bricks/,
			/v_slab_compat:cataclysm\/.*frosted_stone_brick/,
			/v_slab_compat:cataclysm\/.*azure_seastone_brick/,
			/v_slab_compat:upgrade_aquatic\/.*kelpy_stone_brick/,
			/v_slab_compat:ars.*\/.*sourcestone.*brick/,
			/v_slab_compat:aether.*\/.*holystone.*brick/,
		],
		mushroom: [
			'twilightforest:huge_mushgloom',
			'antarchy:glowcap_mushroom_stem',
			'aether_redux:jellyshroom_jelly_block',
			'quark:glow_shroom_block'
		],
		spawner: [],
		terracotta: [
			/terracotta/,
		],
		purpur: [
			/purpur/
		],
		plant: [
			'botania:black_mystical_flower',
			'botania:blue_mystical_flower',
			'botania:brown_mystical_flower',
			'botania:cyan_mystical_flower',
			'botania:gray_mystical_flower',
			'botania:green_mystical_flower',
			'botania:light_blue_mystical_flower',
			'botania:light_gray_mystical_flower',
			'botania:lime_mystical_flower',
			'botania:magenta_mystical_flower',
			'botania:orange_mystical_flower',
			'botania:pink_mystical_flower',
			'botania:purple_mystical_flower',
			'botania:red_mystical_flower',
			'botania:white_mystical_flower',
			'botania:yellow_mystical_flower',
			'mynethersdelight:bullet_pepper',
			'sweety_garden:busy_lizzie',
			'sweety_garden:heather',
			'sweety_garden:pontederia',
			'sweety_garden:shaggy_purslane',
			'sweety_garden:baileya',
			'sweety_garden:edelweiss',
			'sweety_garden:snowdrop',
			'sweety_garden:cyan_poppy',
			'netherexp:soul_torchflower',
			'aether:purple_flower',
			'aether:white_flower',
			'ancient_aether:sunset_rose',
			'ancient_aether:sky_blues',
			'ancient_aether:wynd_thistle',
			'ancient_aether:elevetia',
			'farmersdelight:wild_carrots',
			'farmersdelight:wild_potatoes',
			'farmersdelight:wild_beetroots',
			'farmersdelight:wild_cabbages',
			'farmersdelight:wild_tomatoes',
			'farmersdelight:wild_onions',
			'corn_delight:wild_corn',
			'veggiesdelight:mature_dandelion',
			'veggiesdelight:wild_bellpeppers',
			'veggiesdelight:wild_broccoli',
			'veggiesdelight:wild_cauliflowers',
			'veggiesdelight:wild_garlic',
			'veggiesdelight:wild_sweet_potatoes',
			'veggiesdelight:wild_turnips',
			'veggiesdelight:wild_zucchinis',
			'upgrade_aquatic:white_searocket',
			'upgrade_aquatic:pink_searocket',
			'born_in_chaos_v1:marigolds',
			'born_in_chaos_v1:river_mint',
			'rediscovered:rose',
			'rediscovered:paeonia',
			'rediscovered:cyan_rose',
			'supplementaries:wild_flax',
			'delightful:wild_salmonberries',
			'window_box:snapdresson',
			'window_box:candysnuft',
			'window_box:queen_anelace',
			'window_box:groundberry',
			'window_box:oxidaisel',
			'window_box:glory_incarnata',
			'window_box:witch_pupil',
			'window_box:dispelagonium',
			'buzzier_bees:buttercup',
			'buzzier_bees:white_clover',
			'buzzier_bees:pink_clover',
			'antarchy:lotus',
			'antarchy:spider_lily',
			'antarchy:whirlflower',
			'antarchy:duskbell',
			'outer_end:azure_bud',
			'botania:black_double_flower',
			'botania:blue_double_flower',
			'botania:brown_double_flower',
			'botania:cyan_double_flower',
			'botania:gray_double_flower',
			'botania:green_double_flower',
			'botania:light_blue_double_flower',
			'botania:light_gray_double_flower',
			'botania:lime_double_flower',
			'botania:magenta_double_flower',
			'botania:orange_double_flower',
			'botania:pink_double_flower',
			'botania:purple_double_flower',
			'botania:red_double_flower',
			'botania:white_double_flower',
			'botania:yellow_double_flower',
			'sweety_garden:drimia',
			'upgrade_aquatic:flowering_rush',
			'rediscovered:empty_rose_bush',
			'rediscovered:empty_peony_bush',
			'antarchy:camellia',
			'antarchy:large_nadir_fern',
			'aether_redux:iridia',
			'aether_redux:aurum',
			'aether_redux:spirolyctil',
			'aether_redux:blightshade',
			'quark:water_pink_petals',
			'aether_redux:daggerbloom',
			'aether_redux:lumina',
			'aether_redux:theratip',
			'aether_redux:zyatrix',
			'aether_redux:xaelia_patch',
			'aether_redux:flareblossom',
			'kubejs:daybloom',
			'kubejs:moonglow',
			'kubejs:shiverthorn',
			'kubejs:blinkroot',
			'kubejs:deathweed',
			'kubejs:fireblossom',
			'kubejs:waterleaf',
			'kubejs:wild_daybloom',
			'kubejs:wild_moonglow',
			'kubejs:wild_shiverthorn',
			'kubejs:wild_blinkroot',
			'kubejs:wild_deathweed',
			'kubejs:wild_fireblossom',
			'kubejs:wild_waterleaf',
		],
		basalt: [],
		dirt: [
			'aether:aether_dirt',
			'aether:coarse_aether_dirt',
			'witherstormmod:tainted_dirt',
		],
		netherrack: [
			'evilcraft:infested_netherrack',
		],
		sandstone: [],
		prismarine: [],
		shulker_box: [],
		string: [
			'born_in_chaos_v1:spider_cover',
		],
		stone_ore: [
			'evilcraft:dark_ore',
			'mythicmetals:palladium_ore',
			'minecraft:coal_ore',
			'minecraft:copper_ore',
			'minecraft:diamond_ore',
			'minecraft:emerald_ore',
			'minecraft:gold_ore',
			'minecraft:nether_gold_ore',
			'minecraft:iron_ore',
			'alexscaves:galena_iron_ore',
			'minecraft:lapis_ore',
			'minecraft:redstone_ore',
			'alexscaves:guanostone_redstone_ore',
			'minecraft:nether_quartz_ore',
			'overworld_quartz:overworld_quartz_ore',
			'alexscaves:radrock_uranium_ore',
			'antarchy:uranium_ore',
			'rediscovered:ruby_ore',
			'create:zinc_ore',
			'mythicmetals:adamantite_ore',
			'mythicmetals:aquarium_ore',
			'mythicmetals:banglum_ore',
			'mythicmetals:carmot_ore',
			'mythicmetals:kyber_ore',
			'mythicmetals:manganese_ore',
			'mythicmetals:morkite_ore',
			'mythicmetals:mythril_ore',
			'mythicmetals:orichalcum_ore',
			'mythicmetals:osmium_ore',
			'mythicmetals:platinum_ore',
			'mythicmetals:prometheum_ore',
			'mythicmetals:quadrillum_ore',
			'mythicmetals:runite_ore',
			'mythicmetals:silver_ore',
			'mythicmetals:starrite_ore',
			'mythicmetals:tin_ore',
			'mythicmetals:unobtainium_ore',
			'antarchy:titanium_ore',
		],
		wood: [
			'ars_nouveau:repository',
		],
		obsidian: [
			/obsidian/
		],
		mushroom_stem: [
			'quark:glow_shroom_stem',
			'twilightforest:huge_mushgloom_stem',
		],
		raw_ore_block: [
			'#c:raw_ore_blocks'
		],
		lily_pad: [
			'antarchy:giant_lily_pad',
			'twilightforest:huge_lily_pad',
			'twilightforest:huge_water_lily'
		],
		leaf: [
			'twilightforest:rainbow_oak_leaves',
			'twilightforest:twilight_oak_leaves',
			'twilightforest:canopy_leaves',
			'twilightforest:mangrove_leaves',
			'twilightforest:dark_leaves',
			'twilightforest:time_leaves',
			'twilightforest:transformation_leaves',
			'twilightforest:mining_leaves',
			'twilightforest:sorting_leaves',
			'twilightforest:thorn_leaves',
			'twilightforest:beanstalk_leaves',
			'vinery:dark_cherry_leaves',
			'vinery:apple_leaves',
			'vinery:grapevine_leaves',
			'beachparty:palm_leaves',
			'upgrade_aquatic:river_leaves',
			'window_box:chthonic_yew_leaves',
			'window_box:alfthorne_leaves',
			'antarchy:ouranwood_leaves',
			'antarchy:peach_leaves',
			'antarchy:cranberry_leaves',
			'quark:blue_blossom_leaves',
			'quark:lavender_blossom_leaves',
			'quark:orange_blossom_leaves',
			'quark:yellow_blossom_leaves',
			'quark:red_blossom_leaves',
			'quark:ancient_leaves',
			'aether:skyroot_leaves',
			'aether:golden_oak_leaves',
			'aether:crystal_leaves',
			'aether:crystal_fruit_leaves',
			'aether:holiday_leaves',
			'aether:decorated_holiday_leaves',
			'ancient_aether:crystal_skyroot_leaves',
			'ancient_aether:enchanted_skyroot_leaves',
			'ancient_aether:skyroot_pine_leaves',
			'ancient_aether:blue_skyroot_pine_leaves',
			'ancient_aether:highsproot_leaves',
			'ancient_aether:sakura_leaves',
			'aether_redux:blightwillow_leaves',
			'aether_redux:glacia_leaves',
			'aether_redux:purple_glacia_leaves',
			'aether_redux:gilded_oak_leaves',
			'aether_redux:fieldsproot_leaves',
			'aether_redux:blighted_skyroot_leaves',
			'ars_nouveau:purple_archwood_leaves',
			'ars_nouveau:blue_archwood_leaves',
			'ars_nouveau:red_archwood_leaves',
			'ars_nouveau:green_archwood_leaves',
			'ars_elemental:yellow_archwood_leaves',
		],
		chorus_plant: [
			/cataclysm:chorus/,
			global.getVerticalSlab('cataclysm:chorus_slab'),
			'quark:chorus_weeds',
			'quark:chorus_twist',
			'outer_end:azure_sprouts',
			'outer_end:azure_sprouts',
			'outer_end:ender_roots',
			'outer_end:tall_ender_roots',
			'outer_end:azure_vines',
			'evilcraft:undead_leaves'
		],
		gold: [
			'quark:gold_button',
			'quark:gold_bars',
			/quark:raw_gold_brick/,
			'goldenhopper:golden_hopper',
			'mythicmetals:midas_gold_block',
			'mythicmetals:enchanted_midas_gold_block',
			'oreberriesreplanted:gold_oreberry_bush',
			'supplementaries:gold_door',
			'supplementaries:gold_trapdoor',
			'supplementaries:gold_plaque',
		],
		blackstone: [
			/blackstone/
		],
	};
	Object.entries(auditory).forEach(([sound, ids]) => {
		tags.add(`auditory:${sound}_sounds`, ids);
	});

	tags.add('antarchy:truffalo_tufts', [/kubejs:.*_truffalo_tuft/]);

	tags.removeAll('alexscaves:ferromagnetic_blocks');
});
