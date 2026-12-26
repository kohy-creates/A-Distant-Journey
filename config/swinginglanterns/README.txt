Swinging Lanterns configuration

Files:
- swinginglanterns.json: main gameplay settings.
- addons.json: bells, hanging signs, hanging chains, and any add-on's blocks.
- lantern_overrides.json: force-enable or force-disable lantern support.
- raycast_ignored_blocks.json: blocks ignored by wind raycasts.

lantern_overrides.json
- forceEnable: entries to always treat as supported hanging lanterns.
- forceDisable: entries to never treat as supported hanging lanterns.
- defaultsAlreadyOffered: bookkeeping, not a list to edit. It records the default entries
  this file has already been offered, so a default you delete on purpose stays deleted
  when the mod updates, and a new one still reaches you.
- chainForceEnable: entries to treat as chain segments, for modded chains that
  are not vanilla ChainBlocks and are not in #minecraft:chains.
- chainForceDisable: entries to never treat as chain segments.
- attachMode: AUTO (default), REQUIRE_HANGING or ALWAYS. It decides when a
  force-enabled block counts as hanging. AUTO honours the vanilla 'hanging'
  property when the block has one and accepts blocks that do not have it, which
  is what makes chandeliers and MCreator-style lanterns work. REQUIRE_HANGING
  keeps the old behaviour. ALWAYS accepts every state.

- staticLanternMode: MICRO_MODEL (default) or INVISIBLE. It decides how the
  vanilla, non-animated lantern is kept out of sight. MICRO_MODEL shrinks it to
  nothing, which keeps it as a light anchor for path-tracing shaders but has to
  be implemented for every terrain renderer; if yours is not covered you will see
  two lanterns, one still and one swinging. INVISIBLE makes the block decline to
  render at all, which no renderer can get wrong, at the cost of that shader
  anchor. Check your latest.log for a Swinging Lanterns warning naming your
  renderer before switching. Side effect of INVISIBLE: the block no longer
  contributes to the chunk mesh, so vanilla block-break particles for lanterns
  may not appear. The swinging lantern, its chains and the breaking crack overlay
  are unaffected.

Entry syntax (all four lists):
- "modid" applies to every block from that mod.
- "modid:block_id" targets a single block.
- "#modid:tag_id" targets a block tag. Note that datapack tags come from the
  server, so a tag is empty when you join a server without the mod; use plain
  ids for client-side-only setups.
- forceDisable and chainForceDisable win over the matching force-enable list.

raycast_ignored_blocks.json
- ignored: list of block ids or block tags (tags start with '#').
- Example entries: "minecraft:torch" or "#minecraft:leaves".

swinginglanterns.json
- playerPassThroughLanternColliders: on by default. Lets players walk through the
  hanging lantern and chain, which is what makes it possible to hit the swinging
  model rather than being stopped by the vanilla block short of it.
  It needs singleplayer, or a server running this mod. Collision is decided by
  the server, so on a vanilla server you are pushed back out and the setting has
  no effect at all - the in-game toggle says so next to the option when that is
  the case. Everything else the physics does works on any server.

addons.json
- One entry per kind of block, under "types": "swingingbells:bell",
  "swingingsigns:hanging_sign" and "swingingchains:chain" come with the mod.
- enabled: false leaves the block as the game made it: it does not swing, and
  nobody walks through it. To swing lanterns only, set it to false in all three.
- windPercent, pushPercent: 0 to 200. How far the wind and pushes move it.
- playerPassThrough (bells and chains): whether players walk through it. A server
  running this mod reads its own copy of this file for it.

Aurora's Lanterns
- Its hanging lanterns (amethyst, redstone) swing like any other lantern.
- Its wall lanterns are swung by this mod's physics while physicsEnabled and
  physicsAuroraWallLanterns (swinginglanterns.json) are both true. Set
  physicsAuroraWallLanterns to false, or forceDisable a wall lantern id, to give
  it back Aurora's own sway. Aurora still decides the bonk sound, the comparator
  output and the advancement on the server.
- Its ceiling chandeliers swing with their candles on Fabric 1.21.11, 26.1, 26.2
  and 26.3, and on NeoForge 26.1. Wall and standing chandeliers stay still. forceDisable
  "auroraslanterns:chandelier/<set>/ceiling/<size>" keeps one still.
- Never forceEnable Aurora's wall lanterns or chandeliers: they are drawn by their
  own renderer or with geometry only Aurora can produce, and the entry is refused.
- Its swinging ceiling chandeliers, and the chain above them, follow
  playerPassThroughLanternColliders as lanterns do, in singleplayer or on a
  server running this version of the mod or a newer one. An older server keeps
  them solid, and so does this client there. A chandelier left to Aurora stays
  solid, and so do its wall lanterns, whatever the setting.

Macaw's Lights and Lamps
- Its hanging lanterns swing like any other lantern.
- Its wall lanterns swing too, on this client: the lantern about the hook under the
  bracket, the bracket itself still, while physicsMacawsWallLanterns
  (swinginglanterns.json) is true. Set it to false, or forceDisable a wall lantern id
  ("mcwlights:chain_wall_lantern"), to keep them still.
- Its iron, golden and copper chandeliers, large and small, swing under a block, a
  chain or a hanging sign, on this client, while physicsModdedChandeliers
  (swinginglanterns.json) is true. The plate on the ceiling stays where it is. Set it
  to false, or forceDisable a chandelier id ("mcwlights:iron_chandelier"), to keep
  them still. Its ceiling lights and fans are fixed to the ceiling and never swing.

Decorative Lamps
- Its iron, gold and copper chandeliers swing the same way, while
  physicsModdedChandeliers is true. forceDisable a chandelier id to keep one still:
  "decorativelamps:chandelier_basic_iron", or on 1.21.1, where the mod goes by
  another id, "lamps:chandelier_basic_iron". Its other lamps stay still.

Particles
- Particles a swinging lantern gives off (flames, sparkles, redstone dust) follow
  the swing. Start the game with -Dswinginglanterns.disableParticleFollow=true to
  leave them where the still lantern would be.

Notes:
- Entries are case-insensitive; spaces are trimmed.
- Restart the game after editing config files.