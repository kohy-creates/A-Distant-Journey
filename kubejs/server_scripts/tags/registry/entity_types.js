ServerEvents.tags('entity_type', tags => {
	tags.add('witherstormmod:wither_storm_targeting_blacklist', [
		'evilcraft:vengeance_spirit'
	]);

	tags.add('aether:deflectable_projectiles', [
		'neapolitan:bananarrow',
		'cataclysm:amethyst_cluster_projectile',
		'cataclysm:blazing_bone',
		'cataclysm:ender_guardian_bullet',
		'cataclysm:flare_bomb',
		'cataclysm:phantom_arrow',
		'cataclysm:lava_bomb',
		'cataclysm:ignis_fireball',
		'cataclysm:ignis_abyss_fireball',
		'cataclysm:abyss_orb',
		'cataclysm:poison_dart',
		'cataclysm:lightning_spear',
		'cataclysm:lionfish_spike',
		'cataclysm:urchin_spike',
		'cataclysm:wither_missile',
		'cataclysm:wither_howitzer',
		'cataclysm:wither_homing_missile',
		'cataclysm:coral_spear',
		'cataclysm:void_scatter_arrow',
		'cataclysm:void_shard',
		'cataclysm:void_howitzer',
		'cataclysm:sandstorm_projectile',
		'alexscaves:burrowing_arrow',
		'alexscaves:dark_arrow',
		'alexscaves:seeking_arrow',
		'alexscaves:frostmint_spear',
		'alexscaves:limestone_spear',
		'alexscaves:gumball',
		'alexscaves:spinning_peppermint',
		'alexscaves:thrown_ice_cream_scoop',
		'alexscaves:thrown_waste_drum',
		'alexscaves:ink_bomb',
		'alexscaves:soda_bottle_rocket',
		'alexsmobs:enderiophage_rocket',
		'alexsmobs:ice_shard',
		'alexsmobs:mud_ball',
		'alexsmobs:pollen_ball',
		'alexsmobs:sand_shot',
		'alexsmobs:shark_tooth_arrow',
		'alexsmobs:tossed_item',
		'galosphere:palladium_bomb',
		'galosphere:glow_flare',
		'galosphere:spectre_flare',
		'supplementaries:bomb',
		'supplementaries:brick_projectile',
		'supplementaries:cannonball',
		'supplementaries:rope_arrow',
		'quark:torch_arrow',
		'quark:flamerang',
		'quark:pickarang'
	]);

	tags.add('aether:fire_mob', [
		'cataclysm:ignis',
		'quark:foxhound'
	]);

	tags.add('cataclysm:harbinger_none_targets', [
		'evilcraft:vengeance_spirit'
	]);

	tags.removeAll('alexscaves:ferromagnetic_entities');
});
