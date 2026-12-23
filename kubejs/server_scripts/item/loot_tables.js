LootJS.modifiers((event) => {

	for (const [before, after] of Object.entries(global.replaceItemsInChestLoot)) {
		event.addLootTableModifier(/.*chests.*/).replaceLoot(before, after, true)
	}

	for (const [before, after] of Object.entries(global.replaceItemsInEntityLoot)) {
		event.addLootTableModifier(/.*entities.*/).replaceLoot(before, after, true)
	}

	for (const [before, after] of Object.entries(global.replaceItemsInAllLoot)) {
		event.addLootTableModifier(/.*/).replaceLoot(before, after, true)
	}

	const removedFromLoot = [
		/travelersbackpack/,
		/quark\:.*_shard/,
		'artifacts:everlasting_beef',

		'twilightforest:raw_ironwood',
		'twilightforest:ironwood_ingot',
		'twilightforest:uncrafting_table',
		'twilightforest:ice_bow',
		'twilightforest:ender_bow',
		'twilightforest:triple_bow',
		'twilightforest:seeker_bow',

		'minecraft:netherite_ingot',

		'aether:zanite_helmet',
		'aether:zanite_chestplate',
		'aether:zanite_leggings',
		'aether:zanite_boots',

		'aether:zanite_sword',
		'aether:zanite_axe',
		'aether:zanite_pickaxe',
		'aether:zanite_shovel',

		'farmersdelight:diamond_knife',
		'delightful:flint_knife',
		'farmersdelight:flint_knife',

		'aether:life_shard',

		'lost_aether_content:phoenix_sword',
		'lost_aether_content:phoenix_pickaxe',
		'lost_aether_content:phoenix_shovel',
		'lost_aether_content:phoenix_hoe',
		'lost_aether_content:phoenix_axe',
		'aether:phoenix_helmet',
		'aether:phoenix_chestplate',
		'aether:phoenix_leggings',
		'aether:phoenix_boots',

		'aether:neptune_helmet',
		'aether:neptune_chestplate',
		'aether:neptune_leggings',
		'aether:neptune_boots',

		'ancient_aether:warrior_pendant',
		'aether:regeneration_stone',
	].concat(global.blacklistedItemsArray);

	removedFromLoot.forEach(e => event.addLootTableModifier(/.*/).removeLoot(e));

	const removeModifiersFromMods = [
		'@terra_curio',
		'@evilcraft',
		'@travelersbackpack',
		'@tide',
		'@artifacts',
		'@delightful',
		'supplementaries:replace_rope',
		'supplementaries:ash_from_burning_mobs',
		'supplementaries:straw_from_flax',
		'aether_redux:golden_swet_ball_add',
		'aether_redux:construction_ring',
		'aether_redux:swet_sugar_no_genesis',
		'aether_redux:remove_golden_swet_glowstone',
		'farmersdelight:scavenging_feather',
		'farmersdelight:scavenging_ham_from_hoglin',
		'farmersdelight:scavenging_ham_from_pig',
		'farmersdelight:scavenging_leather',
		'farmersdelight:scavenging_pumpkin',
		'farmersdelight:scavenging_rabbit_hide',
		'farmersdelight:scavenging_shulker_shell',
		'farmersdelight:scavenging_smoked_ham_from_hoglin',
		'farmersdelight:scavenging_smoked_ham_from_pig',
		'farmersdelight:scavenging_string',
		'farmersdelight:straw_from_grass',
		'farmersdelight:straw_from_mature_rice',
		'farmersdelight:straw_from_mature_wheat',
		'farmersdelight:straw_from_sandy_shrub',
		'farmersdelight:straw_from_tall_grass',
		'farmersdelight:add_onion_to_illagers',
		'farmersdelight:add_onion_to_zombies',
		'aether_redux:raw_gravitite',
		'aether_redux:raw_veridium',
		'aether_redux:raw_valkyrum',
		'@ends_delight',
		'twilightdelight:scavenging_experiment_115_from_ghast',
		'mynethersdelight:scavenging_onion_from_ghast',
		'mynethersdelight:scavenging_ghasta_from_ghast',
		'mynethersdelight:scavenging_extra_ghasta1',
		'mynethersdelight:scavenging_extra_ghasta0',
		'mynethersdelight:scavenging_hide_from_hoglin',
		'galosphere:pillager_palladium_loot'
	];
	removeModifiersFromMods.forEach(mod => event.removeGlobalModifier(mod));

	function fromChapter(number) {
		return {
			condition: 'adjcore:is_chapter',
			from: number
		};
	}

	function isKnife() {
		return Ingredient.of('#c:tools/knives');
	}

	function hasSilkTouch() {
		return ItemFilter.hasEnchantment('silk_touch');
	}

	// Delightful modifiers reimplemented so that ALI shows the loot properly.
	event.addBlockLootModifier('#leaves')
		.pool(pool => {
			pool.addAlternativesLoot(
				LootEntry.of('delightful:green_tea_leaf').when(c => c.matchMainHand(isKnife()) && c.randomChance(0.8)),
				LootEntry.of('delightful:green_tea_leaf').when(c => c.randomChance(0.05)),
			);
		});

	event.addBlockLootModifier('delightful:cantaloupe')
		.removeLoot('delightful:cantaloupe')
		.pool(pool => {
			pool.addAlternativesLoot(
				LootEntry.of('delightful:cantaloupe').when(c => c.matchMainHand(hasSilkTouch())),
				LootEntry.of('delightful:cantaloupe_slice').limitCount([2, 3]),
			);
		});

	event.addBlockLootModifier('delightful:mini_melon')
		.removeLoot('delightful:mini_melon')
		.pool(pool => {
			pool.addAlternativesLoot(
				LootEntry.of('delightful:mini_melon').when(c => c.matchMainHand(hasSilkTouch())),
				LootEntry.of('melon_slice').limitCount([2, 3]),
			);
		});

	event.addEntityLootModifier('goat')
		.pool(pool => {
			pool.addAlternativesLoot(
				// LootEntry.of('delightful:cooked_goat').limitCount([0, 1]).applyLootingBonus([0, 1]).when(c => c.matchEntity(entity => {
				// 	entity.isOnFire(true);
				// })),
				LootEntry.of('delightful:raw_goat').limitCount([0, 2]).applyLootingBonus([0, 1])
			);
		});

	event.addEntityLootModifier('piglin')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('farmersdelight:ham').when(c => c.randomChanceWithLooting(0.1, 0.1))
			);
		});

	event.addEntityLootModifier('pig')
		.removeLoot('sugar');

	event.addEntityLootModifier('hoglin')
		.replaceLoot('raw_porkchop', 'mynethersdelight:hoglin_loin', true)
		.removeLoot('mynethersdelight:hoglin_hide')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('mynethersdelight:hoglin_hide').when(c => c.randomChanceWithLooting(0.05, 0.01))
			)
		});

	event.addEntityLootModifier(['iron_golem', 'witherstormmod:sickened_iron_golem'])
		.removeLoot('minecraft:iron_ingot')
		.replaceLoot('poppy', 'rediscovered:rose', true)
		.pool(pool => {
			pool.rolls([1, 3]);
			pool.addWeightedLoot([
				LootEntry.of('iron_block').withWeight(1),
				LootEntry.of('iron_ingot').limitCount([1, 3]).applyLootingBonus([0, 1]).withWeight(6),
			])
		});

	event.addEntityLootModifier(['iron_golem'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('carved_pumpkin').when(c => c.randomChance(0.5)));
		});

	// Aether: Redux
	event.addEntityLootModifier([
		'aether:swet',
		'aether:golden_swet',
		'aether_redux:vanilla_swet'
	])
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('sugar').limitCount([0, 2]).applyLootingBonus([0, 1])
			);
		});

	event.addEntityLootModifier('aether:golden_swet')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('glowstone_dust').limitCount([0, 3]).applyLootingBonus([0, 1])
			);
		});

	event.addBlockLootModifier('aether:gravitite_ore')
		.removeLoot('aether:gravitite_ore')
		.pool(pool => {
			pool.addAlternativesLoot(
				LootEntry.of('aether:gravitite_ore').when(c => c.matchMainHand(hasSilkTouch())),
				LootEntry.of('aether_redux:raw_gravitite').applyOreBonus('minecraft:fortune'),
			);
		});

	event.addBlockLootModifier('aether_redux:veridium_ore')
		.removeLoot('aether_redux:veridium_ore')
		.pool(pool => {
			pool.addAlternativesLoot(
				LootEntry.of('aether_redux:veridium_ore').when(c => c.matchMainHand(hasSilkTouch())),
				LootEntry.of('aether_redux:raw_veridium').applyOreBonus('minecraft:fortune'),
			);
		});

	event.addBlockLootModifier('ancient_aether:valkyrum_ore')
		.removeLoot('ancient_aether:valkyrum_ore')
		.pool(pool => {
			pool.addAlternativesLoot(
				LootEntry.of('ancient_aether:valkyrum_ore').when(c => c.matchMainHand(hasSilkTouch())),
				LootEntry.of('aether_redux:raw_valkyrum').applyOreBonus('minecraft:fortune'),
			);
		});

	// End's Delight
	event.addEntityLootModifier('endermite')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('ends_delight:raw_ender_mite_meat').limitCount([0, 1])
			);
		});

	// More seed types from grass and ferns
	const replaceSeedsIn = [
		'grass', 'fern',
		'tall_grass', 'large_fern'
	];
	replaceSeedsIn.forEach(block => {
		event.addBlockLootModifier(block)
			.removeLoot('minecraft:wheat_seeds')
			.pool(pool => {
				pool.rolls(1);
				pool.randomChanceWithEnchantment(
					'minecraft:fortune',
					[
						0.1,
						0.05
					]
				);
				pool.not(c => c.matchMainHand(ForgeItemFilter.canPerformAction('shears_dig')));
				pool.addWeightedLoot([
					LootEntry.of('wheat_seeds').withWeight(350),
					LootEntry.of('beetroot_seeds').withWeight(40),
					LootEntry.of('pumpkin_seeds').withWeight(2),
					LootEntry.of('melon_seeds').withWeight(2),
					LootEntry.of('etcetera:cotton_seeds').withWeight(210),
				]);
			})
			.pool(pool => {
				pool.addLoot(
					LootEntry.of('farmersdelight:straw').when(c => c.matchMainHand(isKnife()) && c.randomChance(0.2))
				)
			});
	});

	// Artifacts mod rework
	event.addLootTableModifier('artifacts:artifact').removeLoot(ItemFilter.ALWAYS_TRUE);

	event.addLootTableModifier([
		'minecraft:chests/village/village_plains_house',
		'minecraft:chests/village/village_snowy_house',
		'minecraft:chests/village/village_savanna_house',
		'minecraft:chests/village/village_taiga_house',
		'minecraft:chests/village/village_desert_house'
	])
		.pool(pool => {
			pool.randomChance(0.1).addAlternativesLoot(
				LootEntry.of('artifacts:novelty_drinking_hat').when((c) => c.randomChance(0.5)),
				LootEntry.of('artifacts:plasting_drinking_hat').when(c => c.randomChance(1.0))
			)
		});

	event.addLootTableModifier('minecraft:chests/underwater_ruin_small')
		.pool(pool => {
			pool.addLoot(LootEntry.of('artifacts:snorkel').when(c => c.randomChance(0.1)));
		});

	event.addLootTableModifier('minecraft:chests/underwater_ruin_big')
		.pool(pool => {
			pool.addLoot(LootEntry.of('artifacts:snorkel').when(c => c.randomChance(0.15)));
		});

	/**
	 * @param {Internal.GroupedLootBuilder_} pool 
	 */
	const skullFragmentDrop = pool => {
		pool.rolls(1);
		pool.addLoot(
			LootEntry.of('kubejs:skull_fragment')
				.when(c => c.randomChanceWithLooting(0.33, 0.17))
				.limitCount([1, 3])
				.applyLootingBonus([0, 1])
		);
	}

	event.addEntityLootModifier('minecraft:wither_skeleton')
		.removeLoot('minecraft:wither_skeleton_skull')
		.pool(skullFragmentDrop)
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('travelersbackpack:wither').when(c => c.randomChanceWithLooting(0.002, 0.001)));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:holy_water').when(c => c.randomChance(0.03)))
		});

	event.addEntityLootModifier('netherdepthsupgrade:wither_bonefish')
		.removeLoot('minecraft:wither_skeleton_skull')
		.pool(skullFragmentDrop);

	event.addEntityLootModifier('minecraft:blaze')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('travelersbackpack:blaze').when(c => c.randomChanceWithLooting(0.002, 0.001)));
		});

	event.addEntityLootModifier('minecraft:warden')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('travelersbackpack:warden'));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('composite_material:warden_hand').limitCount([1, 2]))
		});

	event.addEntityLootModifier('minecraft:enderman')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('travelersbackpack:enderman').when(c => c.randomChanceWithLooting(0.002, 0.001)));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:trifold_map').when(c => c.randomChance(0.05)));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('ends_delight:enderman_gristle').limitCount([1, 2]).when(c => c.randomChanceWithLooting(0.5, 0.25)).applyLootingBonus([0, 1]));
		});

	event.addEntityLootModifier('minecraft:ghast')
		.removeLoot('mynethersdelight:ghasta')
		.removeLoot('gunpowder')
		.pool(pool => {
			pool.addLoot(LootEntry.of('gunpowder').limitCount([2, 6]).applyLootingBonus([0, 2]));
		})
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('travelersbackpack:ghast').when(c => c.randomChanceWithLooting(0.025, 0.025)));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('twilightforest:experiment_115').when(c => c.randomChanceWithLooting(0.1, 0.05) && c.customCondition(fromChapter(3))));
		});

	event.addEntityLootModifier('minecraft:creeper')
		.removeLoot(ItemFilter.ALWAYS_TRUE)
		.pool(pool => {
			pool.addLoot(LootEntry.of('gunpowder').limitCount([0, 4]).applyLootingBonus([0, 2]));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('#creeper_drop_music_discs').when(c => c.or(
				or => {
					or.randomChanceWithLooting(0.02, 0.005);
					or.matchEntity(entity => entity.anyType('#skeletons'));
				}
			)));
		});

	// Mutant Monsters
	event.addEntityLootModifier('mutantmonsters:mutant_creeper')
		.pool(pool => {
			pool.addLoot(LootEntry.of('gunpowder').limitCount([4, 10]).applyLootingBonus([0, 4]));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('savage_and_ravage:creeper_spores').limitCount([9, 16]).applyLootingBonus([0, 5]));
		})
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('travelersbackpack:creeper').when(c => c.randomChanceWithLooting(0.15, 0.075)));
		});

	// Twilight Forest
	event.addEntityLootModifier('twilightforest:skeleton_druid')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('twilightforest:steeleaf_ingot')
				.limitCount([1, 2])
				.applyLootingBonus([0, 1])
				.when(c => c.randomChanceWithLooting(0.25, 0.0833))
			);
		});

	event.addEntityLootModifier('twilightforest:carminite_ghastguard')
		.removeLoot(ItemFilter.ALWAYS_TRUE)
		.pool(pool => {
			pool.addLoot(LootEntry.of('ghast_tear').limitCount([0, 2]))
		});

	event.addEntityLootModifier('twilightforest:carminite_ghastling')
		.removeLoot(ItemFilter.ALWAYS_TRUE);

	event.addEntityLootModifier('twilightforest:fire_beetle')
		.removeLoot(ItemFilter.ALWAYS_TRUE)
		.pool(pool => {
			pool.addLoot(LootEntry.of('blaze_powder').limitCount([0, 2]).applyLootingBonus([0, 1]));
		});

	// Cracker's Wither Storm
	event.addEntityLootModifier([
		'witherstormmod:sickened_zombie',
		'witherstormmod:sickened_skeleton',
		'witherstormmod:sickened_spider',
		'witherstormmod:sickened_creeper',
		'witherstormmod:sickened_villager',
		'witherstormmod:sickened_phantom',
		'witherstormmod:sickened_chicken',
		'witherstormmod:sickened_parrot',
		'witherstormmod:sickened_wolf',
		'witherstormmod:sickened_cat',
		'witherstormmod:sickened_bee',
		'witherstormmod:sickened_cow',
		'witherstormmod:sickened_mushroom_cow',
		'witherstormmod:sickened_pillager',
		'witherstormmod:sickened_vindicator',
		'witherstormmod:sickened_iron_golem',
		'witherstormmod:sickened_pig',
		'witherstormmod:sickened_snow_golem',
	])
		.pool(pool => {
			pool.addLoot(LootEntry.of('witherstormmod:tainted_dust')
				.when(c => c.randomChanceWithLooting(0.2, 0.05))
				.limitCount([1, 2])
				.applyLootingBonus([0, 1])
			)
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:holy_water').when(c => c.randomChance(0.01)))
		});

	event.addEntityLootModifier(['witherstormmod:sickened_iron_golem'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('witherstormmod:tainted_carved_pumpkin').when(c => c.randomChance(0.5)));
		});

	event.addEntityLootModifier('witherstormmod:sickened_creeper')
		.removeLoot('witherstormmod:withered_flesh')
		.removeLoot('gunpowder')
		.pool(pool => {
			pool.addLoot(LootEntry.of('gunpowder').limitCount([0, 4]).applyLootingBonus([0, 2]));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('#creeper_drop_music_discs').when(c => c.or(
				or => {
					or.randomChanceWithLooting(0.02, 0.005);
					or.matchEntity(entity => entity.anyType('#skeletons'));
				}
			)));
		});

	// Alex's Caves
	event.addEntityLootModifier('alexscaves:magnetron')
		.pool(pool => {
			pool.rolls(0);
			pool.addLoot(LootEntry.of('alexscaves:heart_of_iron'));
		})
		.pool(pool => {
			pool.rolls(2);
			pool.addLoot(LootEntry.of('alexscaves:raw_scarlet_neodymium').limitCount([-1, 2]).applyLootingBonus([0, 1]));
			pool.addLoot(LootEntry.of('alexscaves:raw_azure_neodymium').limitCount([-1, 2]).applyLootingBonus([0, 1]));
		});

	event.addEntityLootModifier('alexscaves:boundroid')
		.removeLoot('alexscaves:heavyweight')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('alexscaves:raw_scarlet_neodymium').limitCount([-1, 3]).applyLootingBonus([0, 1]));
		});

	/**
	 * @param {$GroupedLootBuilder_} pool 
	 */
	const darkGemPool = pool => {
		pool.rolls(1);
		pool.randomChanceWithLooting(0.05, 0.02)
			.addAlternativesLoot(
				LootEntry.of('evilcraft:dark_gem').when((c) => c.randomChance(0.25)).applyLootingBonus([0, 1]),
				LootEntry.of('evilcraft:dark_gem_crushed').when(c => c.randomChance(1.0)).limitCount([1, 2]).applyLootingBonus([0, 1])
			)
	};

	event.addEntityLootModifier([
		'zombie',
		'husk',
		'born_in_chaos_v1:decaying_zombie',
	])
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('majruszsdifficulty:cloth')
					.when(c => c.randomChanceWithLooting(0.15, 0.05))
			)
		});

	event.addEntityLootModifier(
		[
			'zombie',
			'zombie_villager',
			'born_in_chaos_v1:zombie_bruiser',
			'born_in_chaos_v1:zombie_lumberjack',
			'born_in_chaos_v1:zombie_fisherman',
			'born_in_chaos_v1:zombie_clown',
			'witherstormmod:sickened_zombie',
		])
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('minecraft:feather')
				.limitCount([0, 2])
				.applyLootingBonus([0, 1])
				.when(c => c.randomChanceWithLooting(0.25, 0.15))
			);
		})
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('born_in_chaos_v1:pieceofdarkmetal')
				.limitCount([1, 2])
				.applyLootingBonus([0, 1])
				.when(c => c.randomChanceWithLooting(0.05, 0.025))
			)
		})
		.pool(darkGemPool);

	event.addEntityLootModifier('minecraft:skeleton')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('minecraft:skeleton_skull').when(c => c.randomChanceWithLooting(0.02, 0.02)));
		})
		.pool(darkGemPool)
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('travelersbackpack:skeleton').when(c => c.randomChanceWithLooting(0.002, 0.001)));
		})
	// .pool(pool => {
	// 	pool.rolls(1);
	// 	pool.addLoot(
	// 		LootEntry.of('mcdw:bow_bonebow')
	// 			.when(c => {
	// 				c.randomChanceWithLooting(0.025, 0.005);
	// 				c.anyDimension('minecraft:the_nether');
	// 			})
	// 	);
	// });

	event.addEntityLootModifier('minecraft:stray')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('born_in_chaos_v1:permafrost_shard').limitCount([1, 2]).applyLootingBonus([0, 1]).when(c => c.randomChanceWithLooting(0.33, 0.17)))
		});

	event.addEntityLootModifier('alexsmobs:hammerhead_shark')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(
				LootEntry.of('alexsmobs:shark_tooth')
					.limitCount([1, 2])
					.applyLootingBonus([0, 1])
					.when(c => c.randomChanceWithLooting(0.9, 0.1))
			);
		});

	event.addEntityLootModifier('alexsmobs:frilled_shark')
		.pool(pool => {
			pool.rolls(1);
			pool
				.addLoot(
					LootEntry.of('alexsmobs:shark_tooth')
						.limitCount([1, 2])
						.applyLootingBonus([0, 1])
						.when(c => c.randomChanceWithLooting(0.5, 0.1))
				);
		});

	event.addEntityLootModifier('born_in_chaos_v1:corpse_fish')
		.pool(pool => {
			pool.rolls(1);
			pool
				.addLoot(LootEntry.of('alexsmobs:shark_tooth')
					.applyLootingBonus([0, 1])
					.when(c => c.randomChanceWithLooting(0.1, 0.05)));
		});

	event.addEntityLootModifier('born_in_chaos_v1:glutton_fish')
		.pool(pool => {
			pool.rolls(1);
			pool
				.addLoot(LootEntry.of('alexsmobs:shark_tooth')
					.limitCount([1, 2])
					.applyLootingBonus([0, 1])
					.when(c => c.randomChanceWithLooting(0.333, 0.05)));
		});

	event.addEntityLootModifier([
		'cow',
		'mooshroom',
		'aether:flying_cow',
		'witherstormmod:sickened_cow',
		'witherstormmod:sickened_mushroom_cow',
		'twilightforest:deer',
		'naturalist:deer'
	])
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('artifacts:everlasting_beef')
				.when(c => c.randomChanceWithLooting(0.002, 0.0005))
				.limitCount(1)
			)
		});

	event.addEntityLootModifier('born_in_chaos_v1:pumpkinhead')
		.removeLoot(ItemFilter.ALWAYS_TRUE);

	event.addLootTableModifier([
		'idas:chests/archmages_tower/archmages_tower_library',
		'idas:chests/archmages_tower/archmages_tower_treasure',
	])
		.removeLoot(ItemFilter.ALWAYS_TRUE);

	event.addEntityLootModifier('born_in_chaos_v1:nightmare_stalker')
		.removeLoot('born_in_chaos_v1:nightmare_stalker_skull')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('born_in_chaos_v1:nightmare_stalker_skull')
					.when(c => c.randomChanceWithLooting(0.75, 0.25))
			);
		});

	event.addEntityLootModifier('born_in_chaos_v1:lifestealer_true_form')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('terra_curio:moon_stone')
					.when(c => c.randomChanceWithLooting(0.5, 0.25))
			);
		});

	event.addEntityLootModifier('born_in_chaos_v1:firelight')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('blaze_powder')
					.limitCount([0, 2])
					.applyLootingBonus([0, 2])
			);
		});

	event.addEntityLootModifier('born_in_chaos_v1:bone_imp')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('blaze_powder')
					.limitCount([0, 1])
					.applyLootingBonus([0, 1])
			);
		});

	event.addEntityLootModifier([
		'wolf',
		'witherstormmod:sickened_wolf',
		'born_in_chaos_v1:dread_hound'
	])
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('ars_nouveau:wilden_horn')
				.when(c => c.randomChanceWithLooting(0.5, 0.25))
				.applyLootingBonus([0, 1])
			);
		});

	event.addEntityLootModifier('guardian')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('ars_nouveau:wilden_spike')
				.limitCount([0, 2])
				.applyLootingBonus([0, 1])
			);
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:hand_drill').when(c => c.randomChance(0.009)))
		});

	event.addEntityLootModifier('elder_guardian')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('ars_nouveau:wilden_spike')
				.limitCount([0, 10])
				.applyLootingBonus([0, 3])
			);
		})
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('travelersbackpack:sponge').when(c => c.randomChanceWithLooting(0.25, 0.08)));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:hand_drill').when(c => c.randomChance(0.25)))
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('composite_material:guardian_elder_spike').limitCount([1, 3]));
		});

	function mcdw(type, item) {
		return `mcdw:${type}_${item}`;
	}

	event.addEntityLootModifier('minecraft:witch')
		.removeLoot(mcdw('glaive', 'cackling_broom'))
		.removeLoot('redstone')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of(mcdw('glaive', 'cackling_broom')).when(c => c.randomChanceWithLooting(0.05, 0.025)))
		})
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of('redstone').limitCount([4, 8]).applyLootingBonus([0, 3]))
		});

	event.addLootTableModifier('chests/end_city_treasure')
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of(mcdw('sword', 'obsidian_claymore')).withChance(0.15))
		})
		// .pool(pool => {
		// 	pool.rolls(1);
		// 	pool.addLoot(LootEntry.of(mcdw('bow', 'call_of_the_void')).withChance(0.15))
		// })
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(LootEntry.of(mcdw('crossbow', 'shadow_crossbow')).withChance(0.15))
		});

	event.addLootTableModifier(/^(?=.*\bvillage\b)(?=.*\bchest\b).*/)
		.pool(pool => {
			pool.addLoot(LootEntry.of('travelersbackpack:villager').when(c => c.randomChance(0.05)))
		});

	event.addLootTableModifier('minecraft:chests/desert_pyramid')
		.pool(pool => {
			pool.addLoot(LootEntry.of('travelersbackpack:sandstone').when(c => c.randomChance(0.15)))
		});

	event.addLootTableModifier('minecraft:chests/igloo_chest')
		.pool(pool => {
			pool.addLoot(LootEntry.of('travelersbackpack:snow').when(c => c.randomChance(0.5)))
		});

	event.addEntityLootModifier(['evoker', 'vindicator', 'pillager'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('farmersdelight:onion').when(c => c.randomChanceWithLooting(0.02, 0.01)))
		});

	event.addEntityLootModifier(['pillager', 'witherstormmod:sickened_pillager'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('galosphere:palladium_nugget').limitCount([1, 2]).when(c => c.randomChanceWithLooting(0.4, 0.1)))
		});

	event.addLootTableModifier('artifacts:chests/campsite_chest')
		.pool(pool => {
			pool.rolls(1)
				.randomChance(1 /* If I ever want to change that */)
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:band_of_regeneration'),
				LootEntry.of('terra_curio:cloud_in_a_bottle'),
				LootEntry.of('terra_curio:climbing_claws'),
				LootEntry.of('terra_curio:ancient_chisel'),
				LootEntry.of('terra_curio:hermes_boots'),
			])
		});

	event.addLootTableModifier('alexscaves:chests/underground_cabin')
		.pool(pool => {
			pool.randomChance(1);
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:ancient_chisel'),
				LootEntry.of('terra_curio:climbing_claws'),
				LootEntry.of('terra_curio:cloud_in_a_bottle'),
				LootEntry.of('terra_curio:cobalt_shield'),
			])
		});

	event.addLootTableModifier('artifacts:entities/mimic')
		.pool(pool => {
			pool.randomChance(1);
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:putrid_scent'),
				LootEntry.of('terra_curio:panic_necklace'),
				LootEntry.of('terra_curio:star_cloak'),
				LootEntry.of('terra_curio:titan_glove')
			])
		});

	event.addLootTableModifier('minecraft:chests/nether_bridge')
		.pool(pool => {
			pool.randomChance(0.25);
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:magma_stone'),
				LootEntry.of('terra_curio:lava_charm'),
				LootEntry.of('terra_curio:obsidian_rose'),
				LootEntry.of('terra_curio:treasure_magnet'),
			])
		});

	event.addLootTableModifier('minecraft:chests/ruined_portal')
		.pool(pool => {
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:obsidian_skull')
			])
		})
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('aether:golden_gloves').when(c => c.randomChance(0.4))
			);
		});

	event.addEntityLootModifier([
		'spider',
		'cave_spider',
		'born_in_chaos_v1:baby_spider',
		'born_in_chaos_v1:baby_spider_controlled',
	]).pool(pool => {
		pool.addLoot(LootEntry.of('terra_curio:bezoar').when(c => c.randomChance(0.03)))
	});

	event.addEntityLootModifier([
		'zombie',
		'zombie_villager',
		'born_in_chaos_v1:zombie_bruiser',
		'born_in_chaos_v1:zombie_lumberjack',
		'born_in_chaos_v1:zombie_fisherman',
		'born_in_chaos_v1:zombie_clown',
		'witherstormmod:sickened_zombie',
		'rediscovered:zombie_pigman',

	])
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:vitamins').when(c => c.randomChance(0.01)))
		}).pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:shackle').when(c => c.randomChance(0.015)))
		})

	event.addEntityLootModifier([
		'enderman',
		'phantom'
	])
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:blindfold').when(c => c.randomChance(0.08)))
		})

	event.addEntityLootModifier('husk')
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:energy_bar').when(c => c.randomChance(0.015)))
		})

	event.addEntityLootModifier('minecraft:phantom')
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:energy_bar').when(c => c.randomChance(0.1)))
		})

	event.addEntityLootModifier(['minecraft:slime', 'minecraft:stray'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:fast_clock').when(c => c.randomChance(0.02)))
		})

	event.addEntityLootModifier(['minecraft:stray'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:ice_skates').when(c => c.randomChance(0.01)))
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:flurry_boots').when(c => c.randomChance(0.008)))
		})


	event.addEntityLootModifier(['minecraft:shulker'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:shot_put').when(c => c.randomChanceWithLooting(0.08, 0.02)))
		})
		.pool(pool => {
			LootEntry.of('ends_delight:shulker_meat').when(c => c.randomChanceWithLooting(0.5, 0.5))
		});

	event.addEntityLootModifier(['born_in_chaos_v1:fallen_chaos_knight'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:black_belt').when(c => c.randomChance(0.15)))
		});

	event.addEntityLootModifier(['mutantmonsters:mutant_zombie'])
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('terra_curio:flesh_knuckles')
					.when(c => {
						c.randomChance(0.334);
						c.customCondition(fromChapter(3));
					})
			);
		});

	event.addLootTableModifier(['minecraft:chests/ancient_city'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('terra_curio:flashlight').when(c => c.randomChance(0.2)))
		});

	event.addLootTableModifier(['aether:chests/dungeon/gold/gold_dungeon_reward'])
		.pool(pool => {
			pool.addLoot(LootEntry.of('kubejs:gravitite_hook').when(c => c.randomChance(0.5)))
		});

	event.addEntityLootModifier('born_in_chaos_v1:dread_hound')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('kubejs:moon_charm')
					.when(c => {
						c.randomChanceWithLooting(0.02, 0.01);
						c.customCondition(fromChapter(3));
					})
			);
		});

	event.addLootTableModifier('mythicmetals:gameplay/better_piglin_bartering')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('kubejs:kiketsu_card').when(c => c.randomChance(0.02))
			);
		});

	event.addEntityLootModifier('alexsmobs:crow')
		.removeLoot('feather')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('twilightforest:raven_feather').limitCount([0, 1]).applyLootingBonus([0, 1])
			)
		});

	event.addLootTableModifier('minecraft:chests/simple_dungeon')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('portal_gun:portal_gun')
					.when(c => {
						c.randomChance(0.06);
						c.customCondition(fromChapter(2));
					})
			);
		});

	// Recall Potions and Wormhole Potions in loot tables
	function recallPotRandomDrop(chance, min, max) {
		let amount = [global.getOrDefault(min, 1), global.getOrDefault(max, 1)];
		/**
		 * @param {Internal.GroupedLootBuilder_} pool 
		 */
		let potionPool = (pool) => {
			pool.randomChance(chance).addAlternativesLoot(
				LootEntry.of('wormholepotion:wormhole_potion')
					.limitCount(amount)
					.when(c => {
						c.randomChance(0.5);
						c.customCondition({
							condition: 'adjcore:is_multiplayer'
						});
					}),
				LootEntry.of('majruszsdifficulty:recall_potion')
					.limitCount(amount)
			);
		}
		return potionPool;
	}

	event.addLootTableModifier('minecraft:chests/ancient_city').pool(recallPotRandomDrop(0.66, 2, 4));
	event.addLootTableModifier('minecraft:chests/simple_dungeon').pool(recallPotRandomDrop(0.5, 2, 3));
	event.addLootTableModifier('minecraft:chests/abandoned_mineshaft').pool(recallPotRandomDrop(0.5, 1, 2));
	event.addLootTableModifier('minecraft:chests/jungle_temple').pool(recallPotRandomDrop(0.5, 2, 3));
	event.addLootTableModifier('minecraft:chests/nether_fortress').pool(recallPotRandomDrop(0.35, 1, 3));
	event.addLootTableModifier('minecraft:chests/shipwreck_supply').pool(recallPotRandomDrop(1, 1, 3));
	event.addLootTableModifier('minecraft:chests/buried_treasure').pool(recallPotRandomDrop(1, 2, 5));
	event.addLootTableModifier('minecraft:chests/end_city_treasure').pool(recallPotRandomDrop(0.333, 1, 3));
	event.addLootTableModifier(/minecraft:chests\/.*village.*/).pool(recallPotRandomDrop(0.1, 1, 2));
	event.addLootTableModifier(/.*chests\/.*witch_villa.*/).pool(recallPotRandomDrop(0.1, 1, 2));
	event.addLootTableModifier(/nova_structures:chests\/dungeon.*/).pool(recallPotRandomDrop(0.35, 1, 3));
	event.addLootTableModifier('adjcore:chests/evilcraft_dark_temple').pool(recallPotRandomDrop(0.5, 1, 3));
	event.addLootTableModifier(/veggiesdelight:chests\/vd_wagon.*/).pool(recallPotRandomDrop(1, 1, 2));
	event.addLootTableModifier('twilightforest:chests/hedge_maze').pool(recallPotRandomDrop(0.25, 1, 2));
	event.addLootTableModifier(/twilight_treehouses:chests\/.*/).pool(recallPotRandomDrop(0.25, 1, 3));

	// Fishing + Tide Crates
	event.addLootTableModifier(/tide:chests\/crates\/.*/).pool(recallPotRandomDrop(0.66, 2, 3));

	event.addLootTableModifier('tide:chests/crates/surface_freshwater')
		.pool(pool => {
			pool.rolls([1, 2]);
			pool.randomChance(0.75).addWeightedLoot([
				LootEntry.of('raw_iron').withWeight(7).limitCount([1, 2]),
				LootEntry.of('mythicmetals:raw_tin').withWeight(5).limitCount([1, 2]),
				LootEntry.of('coal').withWeight(8).limitCount([2, 3]),
				LootEntry.of('quartz').withWeight(8).limitCount([3, 7]),
			])
		})
		.pool(pool => {
			pool.randomChance(0.5).addWeightedLoot([
				LootEntry.of('oak_log').withWeight(20).limitCount([2, 8]),
				LootEntry.of('birch_log').withWeight(10).limitCount([2, 8]),
				LootEntry.of('jungle_log').withWeight(4).limitCount([2, 8]),
				LootEntry.of('dark_oak_log').withWeight(6).limitCount([2, 8]),
				LootEntry.of('acacia_log').withWeight(6).limitCount([2, 8]),
				LootEntry.of('spruce_log').withWeight(10).limitCount([2, 8]),
			])
		})
		.pool(pool => {
			pool.randomChance(0.25).addWeightedLoot([
				LootEntry.of('oak_sapling').withWeight(30).limitCount([1, 2]),
				LootEntry.of('birch_sapling').withWeight(20).limitCount([1, 2]),
				LootEntry.of('jungle_sapling').withWeight(4).limitCount([1, 1]),
				LootEntry.of('dark_oak_sapling').withWeight(10).limitCount([1, 3]),
				LootEntry.of('acacia_sapling').withWeight(8).limitCount([1, 2]),
				LootEntry.of('spruce_sapling').withWeight(14).limitCount([1, 2]),
			])
		})
		.pool(pool => {
			pool.randomChance(0.15).addWeightedLoot([
				LootEntry.of('terra_curio:tsunami_in_a_bottle'),
				LootEntry.of('terra_curio:sailfish_boots'),
				LootEntry.of('terra_curio:shoe_spikes'),
			]);
		});

	event.addLootTableModifier('tide:chests/crates/surface_saltwater')
		.pool(pool => {
			pool.rolls([1, 3]);
			pool.randomChance(0.75).addWeightedLoot([
				LootEntry.of('raw_iron').withWeight(7).limitCount([1, 2]),
				LootEntry.of('mythicmetals:raw_aquarium').withWeight(10).limitCount([1, 2]),
				LootEntry.of('coal').withWeight(10).limitCount([2, 3]),
			])
		})
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('upgrade_aquatic:driftwood_log').limitCount([2, 6])
			)
		})
		.pool(pool => {
			pool.randomChance(0.1).addWeightedLoot([
				LootEntry.of('hybrid_aquatic:basking_shark_plushie'),
				LootEntry.of('hybrid_aquatic:bull_shark_plushie'),
				LootEntry.of('hybrid_aquatic:frilled_shark_plushie'),
				LootEntry.of('hybrid_aquatic:great_white_shark_plushie'),
				LootEntry.of('hybrid_aquatic:hammerhead_shark_plushie'),
				LootEntry.of('hybrid_aquatic:thresher_shark_plushie'),
				LootEntry.of('hybrid_aquatic:tiger_shark_plushie'),
				LootEntry.of('hybrid_aquatic:whale_shark_plushie'),
			]);
		})
		.pool(pool => {
			pool.randomChance(0.15).addWeightedLoot([
				LootEntry.of('hybrid_aquatic:manglerfish_fin'),
				LootEntry.of('hybrid_aquatic:manglerfish_lure'),
				LootEntry.of('hybrid_aquatic:eel_scarf'),
				LootEntry.of('hybrid_aquatic:moon_jellyfish_hat'),
			]);
		})
		.pool(pool => {
			pool.randomChance(0.5).addWeightedLoot([
				LootEntry.of('hybrid_aquatic:pink_hatxolotl'),
				LootEntry.of('hybrid_aquatic:cyan_hatxolotl'),
				LootEntry.of('hybrid_aquatic:blue_hatxolotl'),
				LootEntry.of('hybrid_aquatic:brown_hatxolotl'),
				LootEntry.of('hybrid_aquatic:gold_hatxolotl'),

			]);
		})
		.pool(pool => {
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:tsunami_in_a_bottle'),
				LootEntry.of('terra_curio:sailfish_boots'),
				LootEntry.of('terra_curio:flipper'),
				LootEntry.of('terra_curio:water_walking_boots')
			]);
		});

	event.addLootTableModifier('tide:chests/crates/underground')
		.pool(pool => {
			pool.rolls([1, 3]);
			pool.randomChance(0.75).addWeightedLoot([
				LootEntry.of('raw_iron').withWeight(14).limitCount([1, 3]),
				LootEntry.of('raw_gold').withWeight(8).limitCount([1, 2]),
				LootEntry.of('lapis_lazuli').withWeight(8).limitCount([2, 6]),
				LootEntry.of('mythicmetals:raw_tin').withWeight(5).limitCount([1, 2]),
				LootEntry.of('coal').withWeight(4).limitCount([2, 3]),
				LootEntry.of('emerald').withWeight(7).limitCount([1, 3]),
				LootEntry.of('mythicmetals:raw_mythril').withWeight(7).limitCount([1, 2]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 1 })),
				LootEntry.of('mythicmetals:raw_orichalcum').withWeight(7).limitCount([1, 2]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 1 })),
			]);
		})
		.pool(pool => {
			pool.randomChance(0.3).addLoot(
				LootEntry.of('spelunker:amethyst_dust').limitCount([2, 4])
			);
		})
		.pool(pool => {
			pool.randomChance(0.75).addWeightedLoot([
				LootEntry.of('terra_curio:band_of_regeneration'),
				LootEntry.of('terra_curio:hermes_boots'),
				LootEntry.of('terra_curio:cloud_in_a_bottle'),
				LootEntry.of('terra_curio:climbing_claws'),
			]);
		});

	event.addLootTableModifier('tide:chests/crates/deep')
		.pool(pool => {
			pool.rolls([1, 3]);
			pool.randomChance(0.75).addWeightedLoot([
				LootEntry.of('raw_iron').withWeight(14).limitCount([1, 3]),
				LootEntry.of('raw_gold').withWeight(10).limitCount([1, 2]),
				LootEntry.of('redstone').withWeight(8).limitCount([2, 10]),
				LootEntry.of('diamond').withWeight(3).limitCount([1, 3]),
				LootEntry.of('mythicmetals:raw_mythril').withWeight(8).limitCount([1, 3]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 1 })),
				LootEntry.of('mythicmetals:raw_orichalcum').withWeight(8).limitCount([1, 3]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 1 })),
				LootEntry.of('mythicmetals:raw_adamantite').withWeight(5).limitCount([1, 3]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 3 })),
				LootEntry.of('mythicmetals:unobtainium').withWeight(3).limitCount([1, 2]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 5 })),
			]);
		})
		.pool(pool => {
			pool.randomChance(0.6).addLoot(
				LootEntry.of('spelunker:amethyst_dust').limitCount([2, 5])
			);
		})
		.pool(pool => {
			pool.randomChance(0.75).addWeightedLoot([
				LootEntry.of('terra_curio:band_of_regeneration'),
				LootEntry.of('terra_curio:hermes_boots'),
				LootEntry.of('terra_curio:cloud_in_a_bottle'),
				LootEntry.of('terra_curio:climbing_claws'),
			]);
		});

	event.addLootTableModifier('tide:chests/crates/surface_lava')
		.pool(pool => {
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:cross_necklace'),
				LootEntry.of('terra_curio:putrid_scent'),
				LootEntry.of('terra_curio:panic_necklace'),
				LootEntry.of('terra_curio:star_cloak'),
				LootEntry.of('terra_curio:titan_glove'),
			]);
		});

	event.addLootTableModifier('tide:chests/crates/underground_lava')
		.pool(pool => {
			pool.rolls([1, 3]);
			pool.randomChance(0.75).addWeightedLoot([
				LootEntry.of('raw_gold').withWeight(35).limitCount([1, 3]),
				LootEntry.of('redstone').withWeight(23).limitCount([2, 10]),
				LootEntry.of('diamond').withWeight(8).limitCount([1, 3]),
				LootEntry.of('mythicmetals:raw_mythril').withWeight(12).limitCount([1, 3]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 1 })),
				LootEntry.of('mythicmetals:raw_orichalcum').withWeight(12).limitCount([1, 3]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 1 })),
				LootEntry.of('mythicmetals:raw_adamantite').withWeight(7).limitCount([1, 3]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 3 })),
				LootEntry.of('mythicmetals:unobtainium').withWeight(4).limitCount([1, 2]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 5 })),
			]);
		})
		.pool(pool => {
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:cross_necklace'),
				LootEntry.of('terra_curio:putrid_scent'),
				LootEntry.of('terra_curio:panic_necklace'),
				LootEntry.of('terra_curio:star_cloak'),
				LootEntry.of('terra_curio:titan_glove'),
			]);
		});

	event.addLootTableModifier('tide:chests/crates/deep_lava')
		.pool(pool => {
			pool.rolls([1, 3]);
			pool.randomChance(0.75).addWeightedLoot([
				LootEntry.of('raw_gold').withWeight(24).limitCount([1, 3]),
				LootEntry.of('redstone').withWeight(12).limitCount([3, 12]),
				LootEntry.of('diamond').withWeight(8).limitCount([1, 3]),
				LootEntry.of('mythicmetals:raw_mythril').withWeight(12).limitCount([1, 3]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 1 })),
				LootEntry.of('mythicmetals:raw_orichalcum').withWeight(12).limitCount([1, 3]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 1 })),
				LootEntry.of('mythicmetals:raw_adamantite').withWeight(7).limitCount([1, 3]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 3 })),
				LootEntry.of('mythicmetals:unobtainium').withWeight(4).limitCount([1, 2]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 5 })),
			]);
		})
		.pool(pool => {
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:cross_necklace'),
				LootEntry.of('terra_curio:putrid_scent'),
				LootEntry.of('terra_curio:panic_necklace'),
				LootEntry.of('terra_curio:star_cloak'),
				LootEntry.of('terra_curio:titan_glove'),
			]);
		});

	event.addLootTableModifier('tide:chests/crates/nether')
		.pool(pool => {
			pool.rolls([1, 3]);
			pool.randomChance(0.75).addWeightedLoot([
				LootEntry.of('quartz').withWeight(17).limitCount([4, 9]),
				LootEntry.of('raw_gold').withWeight(24).limitCount([1, 3]),
				LootEntry.of('mythicmetals:raw_midas_gold').withWeight(11).limitCount([1, 3]),
				LootEntry.of('mythicmetals:raw_stormyx').withWeight(8).limitCount([1, 2]),
				LootEntry.of('mythicmetals:raw_palladium').withWeight(4).limitCount([1, 2]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 2 })),
				LootEntry.of('ancient_debris').withWeight(2).limitCount([1, 2]).when(c => c.customCondition({ condition: 'adjcore:is_chapter', from: 3 })),
			]);
		})
		.pool(pool => {
			pool.addWeightedLoot([
				LootEntry.of('terra_curio:lava_charm'),
				LootEntry.of('terra_curio:magma_stone'),
				LootEntry.of('terra_curio:obsidian_rose'),
			]);
		});

	// Boss-specific changes
	global.bossMobs.forEach(boss => {
		let treasureBag = `kubejs:treasure_bag_${boss.split(':')[1]}`;
		if (!Item.exists(treasureBag)) treasureBag = `majruszsdifficulty:${boss.split(':')[1]}_treasure_bag`;
		if (Item.exists(treasureBag)) {
			event.addEntityLootModifier(boss).pool(pool => {
				pool.addLoot(
					LootEntry.of(
						treasureBag,
						{
							display: {
								Lore: [
									'{"text":"Given to every player who battled the boss","italic":false,"color":"gold"}'
								]
							}
						}
					)
				);
				pool.rolls(0);
			});
		}

		if (
			boss !== 'botania:doppleganger'
			&& boss !== 'witherstormmod:wither_storm'
		) {
			event.addEntityLootModifier(boss)
				.pool(pool => {
					pool.addLoot(
						LootEntry.of('trofers:large_pillar', 1, `{BlockEntityTag:{Trophy:'adj:trophies/mobs/${boss.replace(':', '_')}'}}`)
							.when(c => c.randomChance(0.1))
					);
				});
		}
	});

	for (let [entityId, eyeId] of Object.entries(global.eyeDrops)) {
		event.addEntityLootModifier(entityId)
			.pool(pool => {
				pool.rolls(0);
				pool.addLoot(
					LootEntry.of(
						`kubejs:eye_of_${global.eyeDrops[entityId]}`,
						{
							display: {
								Lore: [
									'{"text":"Guaranteed to drop on 1st kill","italic":false,"color":"gold"}',
									'{"text":"20%% chance to drop on every next kill","italic":false,"color":"gold"}',
									'{"text":"(33% in Hardcore mode)","italic":false,"color":"gold"}'
								]
							}
						}
					)
				);
			});
	}

	event.addLootTableModifier([
		'kubejs:treasure_bag/aether_slider',
		'kubejs:treasure_bag/aether_sun_spirit',
		'kubejs:treasure_bag/aether_valkyrie_queen',
		'kubejs:treasure_bag/alexscaves_luxtructosaurus',
		'kubejs:treasure_bag/ancient_aether_mutated_aechor_plant',
		'kubejs:treasure_bag/ars_nouveau_wilden_boss',
		'kubejs:treasure_bag/botania_doppleganger_hardmode',
		'kubejs:treasure_bag/botania_doppleganger',
		'kubejs:treasure_bag/cataclysm_ancient_remnant',
		'kubejs:treasure_bag/cataclysm_ender_guardian',
		'kubejs:treasure_bag/cataclysm_ignis',
		'kubejs:treasure_bag/cataclysm_maledictus',
		'kubejs:treasure_bag/cataclysm_netherite_monstrosity',
		'kubejs:treasure_bag/cataclysm_scylla',
		'kubejs:treasure_bag/cataclysm_the_harbinger',
		'kubejs:treasure_bag/cataclysm_the_leviathan',
		'kubejs:treasure_bag/lost_aether_content_aerwhale_king',
		'kubejs:treasure_bag/rediscovered_red_dragon',
		'kubejs:treasure_bag/twilightforest_alpha_yeti',
		'kubejs:treasure_bag/twilightforest_hydra',
		'kubejs:treasure_bag/twilightforest_knight_phantom',
		'kubejs:treasure_bag/twilightforest_lich',
		'kubejs:treasure_bag/twilightforest_minoshroom',
		'kubejs:treasure_bag/twilightforest_naga',
		'kubejs:treasure_bag/twilightforest_snow_queen',
		'kubejs:treasure_bag/twilightforest_ur_ghast',
		'majruszsdifficulty:ender_dragon_treasure_bag',
		'majruszsdifficulty:warden_treasure_bag',
		'majruszsdifficulty:wither_treasure_bag',
		'majruszsdifficulty:raid_treasure_bag',
	])
		.pool(pool => {
			pool.rolls(1);
			pool.addLoot(
				LootEntry.of('minecraft:potion', '{Potion:"minecraft:healing"}')
					.limitCount([5, 12])
			)
		});

	event.addEntityLootModifier('alexscaves:luxtructosaurus')
		.removeLoot('alexscaves:tectonic_shard')
		.pool(pool => {
			pool.addLoot(LootEntry.of('alexscaves:dinosaur_chop').limitCount([5, 12]));
		})
		.pool(pool => {
			pool.addLoot(LootEntry.of('alexscaves:tectonic_shard').limitCount([3, 5]));
		});

	event.addEntityLootModifier('ars_nouveau:wilden_boss')
		.removeLoot('ars_nouveau:wilden_tribute');

	event.addEntityLootModifier('botania:doppleganger')
		.removeLoot('botania:life_essence')
		.pool(pool => {
			pool.addLoot(LootEntry.of('botania:life_essence').limitCount([2, 3]))
		});

	event.addLootTableModifier('botania:gaia_guardian_2')
		.removeLoot('botania:life_essence')
		.pool(pool => {
			pool.addLoot(LootEntry.of('botania:life_essence').limitCount([3, 5]))
		})
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('minecraft:potion', '{Potion:"minecraft:healing"}')
					.limitCount([5, 12])
			)
		});

	event.addEntityLootModifier('cataclysm:ancient_remnant')
		.removeLoot('cataclysm:sandstorm_in_a_bottle')
		.removeLoot('cataclysm:remnant_skull')
		.removeLoot('cataclysm:ancient_metal_block');

	event.addEntityLootModifier('cataclysm:ender_guardian')
		.removeLoot('cataclysm:gauntlet_of_guard');

	event.addEntityLootModifier('cataclysm:ignis')
		.removeLoot('cataclysm:ignitium_ingot');

	event.addEntityLootModifier('cataclysm:maledictus')
		.removeLoot('cataclysm:cursium_ingot');

	event.addEntityLootModifier('cataclysm:netherite_monstrosity')
		.removeLoot('cataclysm:monstrous_horn')
		.removeLoot('cataclysm:lava_power_cell');

	event.addEntityLootModifier('cataclysm:scylla')
		.removeLoot('cataclysm:lacrima')
		.removeLoot('cataclysm:essence_of_the_storm');

	event.addEntityLootModifier('cataclysm:the_harbinger')
		.removeLoot('cataclysm:witherite_block');

	event.addEntityLootModifier('cataclysm:the_leviathan')
		.removeLoot('cataclysm:tidal_claws')
		.removeLoot('cataclysm:abyssal_egg');

	event.addEntityLootModifier('twilightforest:naga')
		.addLoot(pool => {
			pool.addLoot(
				LootEntry.of('twilightforest:hedge')
					.limitCount([12, 28])
			);
		});

	event.addEntityLootModifier('twilightforest:lich')
		.removeLoot('golden_helmet')
		.removeLoot('golden_chestplate')
		.removeLoot('golden_leggings')
		.removeLoot('golden_boots')
		.removeLoot('golden_sword')
		.addLoot(pool => {
			pool.addLoot(
				LootEntry.of('bone')
					.limitCount([4, 8])
			);
		})
		.addLoot(pool => {
			pool.addLoot(
				LootEntry.of('ender_pearl')
					.limitCount([2, 5])
			);
		});

	event.addEntityLootModifier('twilightforest:minoshroom')
		.removeLoot('twilightforest:diamond_minotaur_axe');

	event.addEntityLootModifier('witherstormmod:withered_symbiont')
		.pool(pool => {
			pool.addLoot(
				LootEntry.of('kubejs:tainted_hook').when(c => c.randomChanceWithLooting(0.5, 0.25))
			);
		});

	// Wild alchemy plants drops
	function alchemyPlant(plantId) {
		event.addBlockLootModifier(`kubejs:wild_${plantId}`)
			.pool(pool => {
				pool.addLoot(
					LootEntry.of(`kubejs:${plantId}`)
						.when(c => c.randomChance(0.5))
				);
			})
			.pool(pool => {
				pool.addLoot(
					LootEntry.of(`kubejs:${plantId}_plant_seed`)
						.limitCount([1, 2])
				);
			});
	}

	alchemyPlant('daybloom');
	alchemyPlant('moonglow');
	alchemyPlant('shiverthorn');
	alchemyPlant('deathweed');
	alchemyPlant('blinkroot');
	alchemyPlant('fireblossom');
	alchemyPlant('waterleaf');

	global.disabledEntities.forEach(entityId => {
		event.addEntityLootModifier(entityId)
			.removeLoot(ItemFilter.ALWAYS_TRUE);
	});
});

const fattyAnimalsTag = global.createTagKey('ENTITY_TYPES', 'delightful:fatty_animals');

EntityEvents.death(event => {
	const entity = event.getEntity();
	const player = global.getOrDefault(event.getSource().getPlayer(), null);
	if (entity.isOnFire()) {
		global.dropItem(entity.getLevel(), 'supplementaries:ash', 0, 3, entity.x, entity.y, entity.z);
	}
	if (entity.entityType.is(fattyAnimalsTag)) {
		const looting = player ? global.getLootingLevel(player) : 0;
		if (global.ifRandomChance(33 + looting * 17)) {
			global.dropItem(entity.getLevel(), 'delightful:animal_fat', 1, 1 + looting, entity.x, entity.y, entity.z);
		}
	}
});
