//priority: 1000

/**
 * All rediscovered table and chair IDs. 
 */
global.rediscoveredFurniture = (() => {
	const furnitureTypes = ['chair', 'table'];
	const furnitureVariants = ['oak', 'cherry', 'birch', 'acacia', 'spruce', 'dark_oak', 'jungle', 'mangrove', 'warped', 'crimson', 'bamboo'];
	let furniture = [];
	furnitureVariants.forEach(variant => {
		furnitureTypes.forEach(type => {
			furniture.push('rediscovered:' + variant + '_' + type);
		});
	});
	return furniture;
})();

/**
 * Utility object for possible armor suffixes.
 * All code that references this literally just mixes and matches
 * the suffix to base ID in hopes that it works.
 */
global.armorSuffixes = {
	head: ['_helmet', '_helm', '_hood', '_skull'],
	chest: ['_chestplate', '_tunic', '_robes'],
	legs: ['_leggings', '_pants'],
	feet: ['_boots']
};

/**
 * Returns either the first or second argument if first is null.
 * Because Rhino wouldn't always work well with '||'.
 * @param {object} value
 * @param {object} ifNull
 * @returns {object} 
 */
global.getOrDefault = function (value, ifNull) {
	return (value) ? value : ifNull;
};

/**
 * Returns 'true' if the given value is a string, 'false' otherwise.
 * @param {any} value 
 * @returns {boolean}
 */
global.isString = function (value) {
	return (typeof value === 'string' || value instanceof String);
};

/**
 * Returns the ID of the biome an entity is standing in
 * @param {Internal.Entity_} entity 
 * @returns {String}
 */
global.getBiome = function (entity) {
	return entity.level.getBiome(entity.block.pos).unwrapKey().get().location().toString();
}

global.baseCritChance = 0.04;

/**
 * Returns a list of all entities in a given radius around coordinates
 * @param {Internal.Level} world
 * @param {double} x 
 * @param {double} y 
 * @param {double} z 
 * @param {double} radius 
 * @returns {Internal.Entity_[]}
 */
global.getEntitiesInRadius = function (world, x, y, z, radius) {
	let entities = [];
	world.getEntitiesWithin(AABB.of(
		x - radius, y - radius, z - radius,
		x + radius, y + radius, z + radius
	)).forEach((entity) => {
		if (entity.distanceToSqr(new Vec3d(x, y, z)) <= (radius * radius)) {
			entities.push(entity);
		}
	});
	return entities;
};

const $ResourceKey = Java.loadClass('net.minecraft.resources.ResourceKey');
const DAMAGE_TYPE = $ResourceKey.createRegistryKey('damage_type');
const $DamageSource = Java.loadClass('net.minecraft.world.damagesource.DamageSource');
/**
 * Returns a damage type instance by its ResourceLocation.
 * @param {Internal.Level_} level 
 * @param {Internal.DamageType_} damageType 
 * @param {Internal.Entity_} [projectile] 
 * @param {Internal.Entity_} [thrower] 
 * @returns {Internal.DamageSource_}
 */
global.getDamageSource = function (level, damageType, projectile, thrower) {
	const resourceKey = $ResourceKey.create(DAMAGE_TYPE, Utils.id(damageType));
	const holder = level.registryAccess().registryOrThrow(DAMAGE_TYPE).getHolderOrThrow(resourceKey);
	return new $DamageSource(holder, projectile, thrower);
};

/**
 * Returns a random number between min (inclusive) and max (inclusive)
 * @param {number} min 
 * @param {number} max 
 * @returns {number}
 */
global.getRandomNumber = function (min, max) {
	return Math.random() * (max - min + 1) + min;
};

/**
 * Returns a random integer between min (inclusive) and max (inclusive).
 * @param {integer} min 
 * @param {integer} max 
 * @returns {number}
 */
global.getRandomInt = function (min, max) {
	min = Math.ceil(min);
	max = Math.floor(max);
	return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Returns a random element from a given list.
 * @param {*} list 
 */
global.getRandomElement = function (list) {
	return list[Math.floor(Math.random() * list.length)];
};

/**
 * Returns a true at a specified chance.
 * Chance is a number from 0 to 100.
 * @param {number} chance 
 * @returns {boolean}
 */
global.ifRandomChance = function (chance) {
	return (Math.random() <= chance / 100);
};

/**
 * Transforms uncapitalized strings To Title Case.
 * @param {string} str 
 * @returns {string}
 */
global.toTitleCase = function (str) {
	return str.replace(
		/\w\S*/g,
		text => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
	);
};

/**
 * Replaces all occurences of a string with whatever you want to.
 * Because for some reason JS' 'replaceAll' and 'replace' were a bit wonky.
 * @param {string} str 
 * @param {string} find 
 * @param {string} replace 
 * @returns {string}
 * @example
 * const text = 'Cherry Cherry Banana Cherry';
 * const afterReplace = global.textReplaceAll(text, 'Cherry', 'Apple');
 * // returns 'Apple Apple Banana Apple'
 */
global.textReplaceAll = function (str, find, replace) {
	return str.replace(new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), replace);
};

/**
 * Returns a randomly picked object from a weigted list.
 * @param {Record<object, number>} weightMap 
 * @returns {object}
 * @example
 * entity.setItemSlot('mainhand', global.weightedRandom({
 * 		'mcdw:bow_bonebow': 10,
 *		'mcwd:bow_twisting_vine_bow': 4,
 *		'mcwd:bow_twisting_weeping_bow': 4,
 *	}));
 */
global.weightedRandom = function (weightMap) {
	let entries = Object.keys(weightMap);
	let totalWeight = 0;
	for (let i = 0; i < entries.length; i++) {
		totalWeight += weightMap[entries[i]];
	}
	let random = Math.random() * totalWeight;
	for (let j = 0; j < entries.length; j++) {
		let key = entries[j];
		let weight = weightMap[key];
		if (random < weight) return key;
		random -= weight;
	}
};

/**
 * Rounds a given number to the nearest step.
 * @param {number} value 
 * @param {number} step 
 * @returns {number}
 * @example
 * global.roundToNearest(10.12, 0.05);
 * // returns 10.1
 */
global.roundToNearest = function (value, step) {
	return Math.round(value / step) * step;
};

/**
 * Makes a hex color either lighter or darker based on the second argument.
 * Percent can be either on a [0, 1) scale or [1, 100]. It can also be negative.
 * Taken somewhere from StackOverflow
 * @param {*} color 
 * @param {number} percent 
 * @param {boolean} noHash 
 * @returns {string} 
 */
global.amplifyHexColor = function shadeColor(color, percent, noHash) {

	if (percent < 1 && percent > -1) percent *= 100;
	if (!color.startsWith('#')) color = '#' + color;

	let R = parseInt(color.substring(1, 3), 16);
	let G = parseInt(color.substring(3, 5), 16);
	let B = parseInt(color.substring(5, 7), 16);

	R = parseInt(R * (100 + percent) / 100);
	G = parseInt(G * (100 + percent) / 100);
	B = parseInt(B * (100 + percent) / 100);

	R = (R < 255) ? R : 255;
	G = (G < 255) ? G : 255;
	B = (B < 255) ? B : 255;

	R = Math.round(R)
	G = Math.round(G)
	B = Math.round(B)

	let RR = ((R.toString(16).length == 1) ? '0' + R.toString(16) : R.toString(16));
	let GG = ((G.toString(16).length == 1) ? '0' + G.toString(16) : G.toString(16));
	let BB = ((B.toString(16).length == 1) ? '0' + B.toString(16) : B.toString(16));

	return ((noHash) ? '' : '#') + RR + GG + BB;
};

/**
 * Converts a duration string to ticks.
 * @param {string} string 
 * Duration as a timestamp, e.g. `0:30`for 30 seconds 
 * @param {number} mul
 * Additional multiplier, e.g. if timestamp is `0:30` and multiplier is 2, the total duration will be 60 seconds
 * @returns {number}
 * Specified duration in ticks
 */
global.duration = function (string, mul) {
	let timeTotal, times = string.split(':');
	if (times.length === 3) {
		timeTotal =
			(parseInt(times[0]) * 60 * 60 * 20) + // hours
			(parseInt(times[1]) * 60 * 20) + // minutes
			(parseInt(times[2]) * 20); // seconds
	} else if (times.length === 2) {
		timeTotal =
			(parseInt(times[0]) * 60 * 20) + // minutes
			(parseInt(times[1]) * 20); // seconds
	}
	if (mul) timeTotal *= mul;
	return timeTotal;
};

/**
 * Creates and returns a new MobEffectInstance
 * @param {Internal.Effect_} effect 
 * @param {string} duration 
 * @param {num} level 
 * @param {boolean} isAmbient 
 * @param {boolean} hideParticles 
 * @param {boolean} showIcon 
 * @returns {Internal.MobEffectInstance_}
 */
global.newMobEffectInstance = function (effect, duration, amplifier, isAmbient, hideParticles, showIcon) {
	let ambient = global.getOrDefault(isAmbient, false);
	let hide = global.getOrDefault(hideParticles, false);
	let icon = global.getOrDefault(showIcon, true);
	let amp = global.getOrDefault(amplifier, 0);
	return new $MobEffectInstance(
		effect,
		global.isString(duration) ? global.duration(duration) : duration,
		amp,
		ambient, hide, icon
	);
};

/**
 * Writes to a JSON file only if it isn't already present.
 * @param {string} path 
 * @param {object} json 
 */
global.writeJsonIfAbsent = function (path, json, logAfter) {
	let p = path;
	if (!p.endsWith('.json')) p = p + '.json';
	if (!JsonIO.read(p)) {
		JsonIO.write(p, json);
		if (logAfter) console.log(logAfter);
	}
};

/**
 * Calculates the amount of damage dealt by a magic weapon.
 * @param {Internal.Player_} player 
 * @param {number} baseAmount 
 * @returns {number} - total amount of damage
 */
global.calculateSpellDamage = function (player, baseAmount, randomize) {
	let spellPower = player.getAttribute('ars_nouveau:ars_nouveau.perk.spell_damage').getValue();
	let mul = 1 + spellPower / 100;
	let mul2 = (randomize) ? 1 + global.getRandomNumber(-0.15, 0.15) : 1;
	return baseAmount * mul * mul2;
};

/** @type {Record<string, string>} */
global.lang = {};
/**
 * Adds a translated key to the bootleg lang datagen.
 * @param {string} key 
 * @param {string} value 
 */
global.addTranslation = function (key, value) {
	global.lang[key] = value;
};

/**
 * Returns a new ResourceLocation.
 * @param {string} path
 * @returns {Internal.ResourceLocation_}
 */
global.resourceLocation = function (path) {
	return $ResourceLocation.parse(path);
};

/**
 * Returns the health percentage of an entity as a number between 0 and 100.
 * @param {Internal.LivingEntity_} entity 
 * @returns {number}
 */
global.getHealthPercent = function (entity) {
	return entity.getHealth() / entity.getMaxHealth() * 100;
};

/**
 * Default function to updates the curio state every tick.
 * @param {Internal.ItemStack_} stack 
 */
global.updateCurioEveryTick = function (stack) {
	if (!stack.hasNBT()) {
		stack.nbt = {};
	}
	stack.nbt.t = !(global.getOrDefault(stack.nbt.t, false));
};

/**
 * Returns a list of all bosses that have been killed on the server.
 * Only usable on the server side, but present here due to it being used in some curio functions.
 * @param {Internal.MinecraftServer_} server 
 * @param {boolean} returnAmount 
 * Whether to return the amount of killed bosses (true) or the list of killed bosses (false, default).
 * @returns {string[]|number}
 */
global.getKilledBosses = function (server, returnAmount) {
	let pData = server.persistentData;
	if (!pData.killedBosses) {
		pData.killedBosses = {};
	}
	let list = Object.keys(pData.killedBosses);
	return (returnAmount) ? list.length : list;
};

/**
 * Returns the registry for a given type
 * @param {keyof typeof $ForgeRegistries} registry 
 * @returns {Internal.IForgeRegistry_<any>}
 */
global.getRegistry = function (registry) {
	return $ForgeRegistries[registry];
};

/**
 * Returns an object instance from a given registry by its identifier.
 * @param {keyof typeof $ForgeRegistries} registry 
 * @param {string} id
 * @returns {object} 
 */
global.getRegistryObject = function (registry, id) {
	return global.getRegistry(registry).getValue($ResourceLocation.parse(id));
};

/**
 * Returns the ID of an object in a given registry.
 * @param {keyof typeof $ForgeRegistries} registry 
 * @param {object} object 
 * @returns {string}
 */
global.getRegistryId = function (registry, object) {
	return global.getRegistry(registry).getKey(object).toString();
};

/**
 * Returns a list of all objects in a given registry.
 * @param {keyof typeof $ForgeRegistries} registry 
 * @returns {object[]}
 */
global.getAllRegistryObjects = function (registry) {
	return global.getRegistry(registry).getValues().toArray().sort();
};

global.registryIdCache = {};

/**
 * Returns a list of all IDs in a given registry.
 * @param {keyof typeof $ForgeRegistries} registry 
 * @returns {string[]}
 */
global.getAllRegistryIds = function (registry) {
	if (!global.registryIdCache[registry]) {
		global.registryIdCache[registry] = global.getAllRegistryObjects(registry).map(obj => global.getRegistryId(registry, obj));
	}
	return global.registryIdCache[registry];
};

global.forgeRegistryKeys = [
	'ACTIVITIES', 'ATTRIBUTES', 'BIOMES', 'BIOME_MODIFIER_SERIALIZERS',
	'BLOCKS', 'BLOCK_ENTITY_TYPES', 'BLOCK_STATE_PROVIDER_TYPES', 'CHUNK_STATUS',
	'COMMAND_ARGUMENT_TYPES', 'DISPLAY_CONTEXTS', 'ENCHANTMENTS', 'ENTITY_DATA_SERIALIZERS',
	'ENTITY_TYPES', 'FEATURES', 'FLUIDS', 'FLUID_TYPES',
	'FOLIAGE_PLACER_TYPES', 'GLOBAL_LOOT_MODIFIER_SERIALIZERS', 'HOLDER_SET_TYPES', 'ITEMS',
	'MEMORY_MODULE_TYPES', 'MENU_TYPES', 'MOB_EFFECTS', 'PAINTING_VARIANTS',
	'PARTICLE_TYPES', 'POI_TYPES', 'POTIONS', 'RECIPE_SERIALIZERS',
	'RECIPE_TYPES', 'SCHEDULES', 'SENSOR_TYPES', 'SOUND_EVENTS',
	'STAT_TYPES', 'STRUCTURE_MODIFIER_SERIALIZERS', 'TREE_DECORATOR_TYPES', 'VILLAGER_PROFESSIONS',
	'WORLD_CARVERS',
];

/**
 * Creates a new TagKey for a given registry and resource location.
 * @param {keyof typeof $ForgeRegistries|keyof typeof $Registries} registry
 * @param {string} key
 * @returns {Internal.ForgeRegistries_}
 */
global.createTagKey = function (registry, key) {
	let reg = null;
	if (global.forgeRegistryKeys.includes(registry)) reg = $ForgeRegistries$Keys[registry];
	else reg = $Registries[registry];
	return $TagKey.create(reg, global.resourceLocation(key));
};

/**
 * Plays a sound at the given coordinates in the given level.
 * If pitch is an array, it will be randomized between the two values.
 * If targetPlayer is specified, only that player will hear the sound.
 * @param {Internal.Level_} level 
 * @param {float} x 
 * @param {float} y 
 * @param {float} z 
 * @param {Internal.SoundEvent_} soundId 
 * @param {Internal.SoundSource_} category 
 * @param {float} volume 
 * @param {float|float[]} pitch 
 * @param {Internal.Player_} [targetPlayer]
 */
global.playSound = function (level, x, y, z, soundId, category, volume, pitch, targetPlayer) {
	let p = (Array.isArray(pitch)) ? Math.random() * (pitch[1] - pitch[0]) + pitch[0] : pitch;
	level.playSound(
		global.getOrDefault(targetPlayer, null),
		x, y, z,
		soundId, category,
		volume, p
	);
};

const dyeDepotColors = [
	'maroon', 'rose', 'coral', 'indigo',
	'navy', 'slate', 'olive', 'amber',
	'beige', 'teal', 'mint', 'aqua',
	'verdant', 'forest', 'ginger', 'tan'
];

/**
 * Checks if a given color is a color coming from the Dye Depot mod.
 * @param {Internal.DyeColor_} color 
 */
global.isDyeDepotColor = function (color) {
	return dyeDepotColors.includes(color.toString());
};

/**
 * Quick helper to return a different namespace where appropriate
 * if the supplied color is a Dye Depot color.
 * Used in block registry and in server recipes.
 * @param {Internal.DyeColor_} color 
 * @param {any} ifTrue 
 * @param {any} ifFalse 
 * @returns {typeof ifTrue|typeof ifFalse}
 */
global.ifDyeDepot = function (color, ifTrue, ifFalse) {
	return global.isDyeDepotColor(color) ? ifTrue : ifFalse;
};

/**
 * Gets the lunar forecast for the given level.
 * @param {Internal.Level_} level
 * @returns {string|null} The ID of the current lunar event, or null if there is none.
 */
global.getCurrentLunarEvent = function (level) {
	let optional = $EnhancedCelestials.lunarForecastWorldData(level);
	let id = null;
	if (optional.isPresent()) {
		/** @type {Internal.LunarEvent_} */
		let currentEvent = optional.get().currentLunarEvent();
		let lunarEventId = level
			.registryAccess()
			.registryOrThrow($EnhancedCelestialsRegistry.LUNAR_EVENT_KEY)
			.getKey(currentEvent);
		id = lunarEventId.toString();
	}
	return id;
};

/**
 * Gets the current season for the given level.
 * @param {Internal.Level_} level 
 * @returns {string} The current season name, or null if there is none.
 */
global.getCurrentSeason = function (level) {
	$SeasonHelper.getSeasonState(level).getSeason().name().toLowerCase();
};

/**
 * Evaluates a mathematical expression.
 * @param {string} expr 
 * @returns {number}
 */
global.parseMath = function (expr) {
	return Function(`'use strict'; return (${expr})`)()
};

/**
 * Formats a number for display. Extra decimal places are cut off and the 0 is removed if the number is a whole number.
 * @param {number|string} number 
 * @param {number} decimalPlaces
 * @returns {string}
 */
global.formatNumber = function (number, decimalPlaces) {
	let d = global.getOrDefault(decimalPlaces, 1);
	let split = String(number).split('.');
	if (split.length > 1 && parseFloat(split[1].substring(0, decimalPlaces)) != 0) {
		return split[0] + '.' + split[1].substring(0, decimalPlaces);
	}
	return split[0];
};

/**
 * Normalizes a resource location by adding the 'minecraft:' prefix if it's missing.
 * @param {string} id 
 * @returns {string}
 */
global.normalizeResourceLocation = function (id) {
	if (!id.includes(':')) {
		if (id.startsWith('#')) {
			return '#minecraft:' + id.substring(1);
		}
		return 'minecraft:' + id;
	}
	return id;
};

global.isHostile = function (entity) {
	return entity instanceof $Enemy;
};

global.getMaxMana = function (player) {
	return player.getAttribute('ars_nouveau:ars_nouveau.perk.max_mana').getValue();
};

/**
 * Gets the entries in a tag.
 * @param {keyof typeof $ForgeRegistries} registry
 * @param {string} tag
 * @returns
 */
global.getEntriesInTag = function (registry, tag) {
	return global.getRegistry(registry).tags()
		.getTag(global.createTagKey(registry, tag))
		.getValues();
};

global.uuidCache = {};

const $UUID = Java.loadClass('java.util.UUID');
const $String = Java.loadClass('java.lang.String');

/**
 * Generates a UUID based on a seed.
 * @param {string} seed 
 * @returns {string}
 */
global.uuid = function (seed) {
	if (global.uuidCache[seed]) {
		return global.uuidCache[seed];
	}
	let uuid = $UUID.nameUUIDFromBytes(new $String(seed).getBytes()).toString();
	global.uuidCache[seed] = uuid;
	return uuid;
};

global.attributes = {
	'armor': 'minecraft:generic.armor',
	'max_health': 'minecraft:generic.max_health',
	'attack_damage': 'minecraft:generic.attack_damage',
	'attack_speed': 'minecraft:generic.attack_speed',
	'knockback_resistance': 'minecraft:generic.knockback_resistance',
	'spell_damage': 'ars_nouveau:ars_nouveau.perk.spell_damage',
	'max_mana': 'ars_nouveau:ars_nouveau.perk.max_mana',
	'mana_regen': 'ars_nouveau:ars_nouveau.perk.mana_regen',
	'flight_time': 'adjcore:generic.flight_time',
	'health_regen': 'adjcore:generic.health_regeneration',
	'damage': 'adjcore:player.damage_dealt',
	'healing_cooldown': 'adjcore:player.healing_potion_cooldown',
	'mana_cost': 'adjcore:player.mana_cost_reduction',
	'damage_reduction': 'adjcore:generic.damage_reduction',
	'projectile_damage_reduction': 'adjcore:generic.projectile_damage_reduction',
	'safe_fall_distance': 'adjcore:generic.safe_fall_distance',
	'extra_fortune': 'adjcore:generic.extra_fortune_level',
	'armor_pierce': 'attributeslib:armor_pierce',
	'arrow_damage': 'attributeslib:arrow_damage',
	'arrow_velocity': 'attributeslib:arrow_velocity',
	'cold_damage': 'attributeslib:cold_damage',
	'crit_chance': 'attributeslib:crit_chance',
	'crit_damage': 'attributeslib:crit_damage',
	'dodge_chance': 'attributeslib:dodge_chance',
	'draw_speed': 'attributeslib:draw_speed',
	'experience_gained': 'attributeslib:experience_gained',
	'fire_damage': 'attributeslib:fire_damage',
	'life_steal': 'attributeslib:life_steal',
	'mining_speed': 'attributeslib:mining_speed',
	'overheal': 'attributeslib:overheal',
	'elytra_flight': 'attributeslib:elytra_flight',
	'creative_flight': 'attributeslib:creative_flight',
	'critical_bonus_damage': 'additionalentityattributes:player.critical_bonus_damage',
	'water_movement_speed': 'additionalentityattributes:generic.water_speed',
	'water_visibility': 'additionalentityattributes:player.water_visibility',
	'lung_capacity': 'additionalentityattributes:generic.lung_capacity',
	'lava_movement_speed': 'additionalentityattributes:generic.lava_speed',
	'lava_visibility': 'additionalentityattributes:player.lava_visibility',
	'bonus_loot_count_rolls': 'additionalentityattributes:player.bonus_loot_count_rolls',
	'bonus_rare_loot_rolls': 'additionalentityattributes:player.bonus_rare_loot_rolls',
	'jump_height': 'additionalentityattributes:generic.jump_height',
	'pickup_range': 'terra_curio:pickup_range',
	'dash_distance': 'combatroll:distance',
	'dash_recharge': 'combatroll:recharge',
	'dash_count': 'combatroll:count',
	'movement_speed': 'minecraft:generic.movement_speed',
	'attack_knockback': 'minecraft:generic.attack_knockback',
	'luck': 'minecraft:generic.luck',
	'double_jumps': 'doublejumpattribute:doublejumpattribute',
	'block_reach': 'forge:block_reach',
	'entity_reach': 'forge:entity_reach',
	'gravity': 'forge:entity_gravity',
	'swim_speed': 'forge:swim_speed',
	'step_height': 'forge:step_height_addition',
	'pixie_spawn_chance': 'botania:pixie_spawn_chance',
	'fall_damage_reduction': 'adjcore:generic.fall_damage_reduction',
	'wither_storm_target_stationary_flying_speed': 'witherstormmod:target_stationary_flying_speed',
	'wither_storm_slow_flying_speed': 'witherstormmod:slow_flying_speed',
	'wither_storm_evolution_speed': 'witherstormmod:evolution_speed',
	'wither_storm_hunchback_follow_range': 'witherstormmod:hunchback_follow_range',
	'healing_power': 'kubejs:healing_power',
};

/**
 * Shortcut for typing most common attributes.
 * @param {keyof typeof global.attributes} id 
 * @returns {string}
 */
global.attribute = function (id) {
	return global.attributes[id];
};

global.getVerticalSlab = function (block) {
	let split = block.split(':');
	let namespace = split[0];
	let type = split[1].replace('_slab', '_vertical_slab');
	switch (namespace) {
		case 'quark':
		case 'minecraft': {
			return `quark:${type}`;
		}
		default: {
			return `v_slab_compat:${namespace}/${type}`;
		}
	}
};

/**
 * Wraps a line of text to a maximum length.
 * @param {string} str 
 * @param {number} max 
 * @returns {string[]}
 */
global.wrapLine = function (str, max) {
	let words = str.split(' ');
	let out = [];
	let current = '';

	words.forEach(word => {
		if ((current + word).length + 1 <= max)
			current += (current ? ' ' : '') + word;
		else {
			out.push(current);
			current = word;
		}
	});

	if (current) out.push(current);
	return out;
};

/**
 * Converts a value to an array if it is not already an array.
 * For stuff that needs arrays for whatever reason.
 * @param {object|object[]} obj 
 * @returns {object[]}
 */
global.arraify = function (obj) {
	if (Array.isArray(obj)) return obj;
	return [obj];
};
