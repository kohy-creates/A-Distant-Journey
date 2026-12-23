/** @type {null} */
const $PotionSicknessEffect = Java.loadClass('xyz.kohara.adjcore.registry.effects.PotionSicknessEffect');

NetworkEvents.dataReceived('quick_heal', event => {
	const player = event.getPlayer();
	if (player.hasEffect('adjcore:potion_sickness') || global.getHealthPercent(player) == 100) return;
	/** @type {Internal.ItemStack_[]} */
	const inventory = event.getPlayer().getInventory().getAllItems().toArray();

	console.log('quick heal keybind pressed, inventory length: ' + inventory.length);

	/** @param {Internal.ItemStack_} item */
	function consumeQuickHealItem(item, isFood) {
		item.finishUsingItem(player.level, player);
		player.playSound(isFood ? 'minecraft:entity.player.burp' : 'minecraft:entity.generic.drink', 1, 1);
	}

	for (let item of inventory) {
		if (item.getId() === 'minecraft:potion' && $PotionSicknessEffect.hasHealingEffect(item)) {
			consumeQuickHealItem(item, false);
			break;
		}
		if (item.getFoodProperties() != null) {
			let found = false;
			item.getFoodProperties().getEffects().forEach(entry => {
				const instance = entry.getFirst();
				if ($PotionSicknessEffect.isHealingEffect(instance.getEffect())) {
					consumeQuickHealItem(item, true);
					found = true;
				}
			});
			if (found) break;
		}
	}
});
