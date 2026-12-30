// The whole page tree of the documentation. It is the one place that says which pages exist:
//  - config.mts builds the left menu from it (the same menu on every page, with the three sections in it),
//  - scripts/make-stubs.mjs creates a stub for every page that has no file yet,
//  - scripts/docs-links.mjs lists the pages of the editor tabs for the addon (DocsLinks.PAGES).
//
// An item is { text, link } for a page, or { text, items } for a group. `title` is the heading of a stub when it differs from `text`,
// and `view` is the name of the tab of the Database editor that the page belongs to (the "?" button opens it).

import { groups as abilitiesAndEffectsClasses } from './classes-abilities-and-effects.mjs'
import { groups as databaseClasses } from './classes-data-and-database.mjs'
import { groups as sharedClasses } from './classes-shared-systems.mjs'
import { groups as statClasses } from './classes-entity-stats.mjs'
import { groups as itemClasses } from './classes-items.mjs'
import { groups as equipmentClasses } from './classes-equipment-definitions.mjs'
import { groups as entityClasses } from './classes-entities.mjs'
import { groups as worldClasses } from './classes-world.mjs'
import { groups as eventClasses } from './classes-events-and-quests.mjs'
import { groups as gameSettingsClasses } from './classes-game-settings.mjs'
import { groups as assetClasses } from './classes-assets.mjs'
import { groups as managerClasses } from './classes-managers.mjs'
import { groups as editorClasses } from './classes-editor.mjs'
import { groups as behaviorClasses } from './classes-behaviors.mjs'
import { groups as userInterfaceClasses } from './classes-user-interface.mjs'

const page = (text, link, extra = {}) => ({ text, link, ...extra })
const kebab = name => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2').toLowerCase()

// A chapter of the basic guide: an overview, a page for each tab of its category, and anything extra
function system(text, slug, tabs, { before = [], after = [] } = {}) {
  return {
    text,
    collapsed: true,
    items: [
      page('Overview', `/basic/${slug}/`, { title: text }),
      ...before,
      ...tabs.map(([tabText, tabSlug, view]) => page(tabText, `/basic/${slug}/${tabSlug}`, { view })),
      ...after,
    ],
  }
}

const abilitiesAndEffects = {
  text: 'Abilities & Effects',
  collapsed: true,
  items: [
    page('Overview', '/basic/abilities-and-effects/', { title: 'Abilities & Effects' }),
    {
      text: 'Abilities',
      collapsed: true,
      items: [
        page('The Abilities editor', '/basic/abilities-and-effects/abilities', { view: 'abilities' }),
        page('Using an ability', '/basic/abilities-and-effects/using-an-ability'),
        page('Targeting', '/basic/abilities-and-effects/targeting'),
        page('Aiming', '/basic/abilities-and-effects/aiming'),
        page('Ability ranks', '/basic/abilities-and-effects/ability-ranks'),
      ],
    },
    {
      text: 'Effects',
      collapsed: true,
      items: [
        page('The Effects editor', '/basic/abilities-and-effects/effects', { view: 'effects' }),
        page('Effect types', '/basic/abilities-and-effects/effect-types'),
        page('Status Effects', '/basic/abilities-and-effects/status-effects', { view: 'status_effects' }),
        page('Immunities', '/basic/abilities-and-effects/immunities', { view: 'immunities' }),
        page('Stacking and groups', '/basic/abilities-and-effects/stacking-and-groups'),
        page('The amount of an effect', '/basic/abilities-and-effects/effect-amount'),
        page('Scaling and trigger rules', '/basic/abilities-and-effects/scaling-and-trigger-rules'),
        page('Crowd control', '/basic/abilities-and-effects/crowd-control'),
        page('Child effects and auras', '/basic/abilities-and-effects/child-effects-and-auras'),
      ],
    },
    page('Skill Trees', '/basic/abilities-and-effects/skill-trees', { view: 'skill_trees' }),
    {
      text: 'Tutorials',
      collapsed: true,
      items: [
        page('About the tutorials', '/basic/abilities-and-effects/tutorials/'),
        page('1. A damage attack', '/basic/abilities-and-effects/tutorials/first-damage-attack'),
        page('2. A cost and a cooldown', '/basic/abilities-and-effects/tutorials/cost-and-cooldown'),
        page('3. Cast time and interrupts', '/basic/abilities-and-effects/tutorials/cast-time-and-interrupts'),
        page('4. A talent tree', '/basic/abilities-and-effects/tutorials/talent-tree'),
      ],
    },
  ],
}

const basicSystems = [
  system('World', 'world', [
    ['Worlds', 'worlds', 'maps'],
    ['Time', 'time-config', 'time_config'],
    ['Sun', 'sun-config', 'sun_config'],
    ['Sky', 'sky-config', 'sky_config'],
    ['Environment', 'environment-config', 'environment_config'],
    ['Weather', 'weather', 'weather'],
    ['Shelters', 'shelter', 'shelter'],
    ['Lamps by the hour', 'lamps', 'shelter'],
    ['Weather Tables', 'weather-tables', 'weather_table'],
    ['Uniques', 'uniques', 'uniques'],
  ], {
    after: [
      page('World Configs', '/basic/world/world-configs'),
      {
        text: 'Tutorials',
        collapsed: true,
        items: [
          page('About the tutorials', '/basic/world/tutorials/'),
          page('1. A day in the valley', '/basic/world/tutorials/a-day-in-the-valley'),
          page('2. Color grading with a LUT', '/basic/world/tutorials/colour-grading-with-a-lut'),
          page('3. A scary dungeon', '/basic/world/tutorials/a-scary-dungeon'),
          page('4. Can everyone see your world?', '/basic/world/tutorials/can-everyone-see-your-world'),
          page('5. A mood for each zone', '/basic/world/tutorials/a-mood-for-each-zone'),
          page('6. A storm rolls in', '/basic/world/tutorials/a-storm-rolls-in'),
        ],
      },
    ],
  }),
  {
    text: 'World Tools & Terrain',
    collapsed: true,
    items: [
      page('Placing objects', '/basic/world/add-object'),
      page('Terrain', '/basic/world/terrain'),
      page('Sculpting', '/basic/world/terrain-sculpting'),
      page('Painting', '/basic/world/terrain-painting'),
      page('Navigation', '/basic/world/terrain-navigation'),
      page('Ground weather', '/basic/world/ground-weather'),
      page('Terrain streaming', '/basic/world/terrain-streaming'),
      page('Other terrain plugins', '/basic/world/terrain-plugins'),
      page('Foliage tools', '/basic/world/terrain-foliage'),
      page('The Unique Object tool', '/basic/world/unique-object-tool'),
      page('Trigger areas', '/basic/world/trigger-areas'),
      page('Zones', '/basic/world/zones'),
      page('World map', '/basic/world/world-map'),
      page('Spawners', '/basic/world/spawners'),
      page('Movement volumes', '/basic/world/movement-volumes'),
      page('Platforms and lifts', '/basic/world/platforms'),
      page('Flying', '/basic/world/flying'),
      page('Camera effects', '/basic/world/camera-effects'),
      page('Your own sky', '/basic/world/your-own-sky'),
      page('Shader globals', '/basic/world/shader-globals'),
      page('Encounters', '/basic/world/encounters'),
    ],
  },
  system('Events & Quests', 'events-and-quests', [
    ['Events', 'events', 'events'],
    ['Quests', 'quests', 'quests'],
    ['Quest Lines', 'quest-lines', 'questlines'],
    ['Global Variables', 'global-variables', 'global_variables'],
    ['Mail', 'mail', 'letters'],
  ], {
    after: [page('Tutorial: your first quest', '/basic/events-and-quests/first-quest'), page('Local Events', '/basic/events-and-quests/local-events'), page('Popups', '/basic/events-and-quests/popups'), page('Event triggers', '/basic/events-and-quests/event-triggers'), page('Event actions', '/basic/events-and-quests/event-actions')],
  }),
  system('Entities', 'entities', [
    ['Playable Character', 'playable-character', 'character_editor'],
    ['Player Classes', 'player-classes', 'player_classes'],
    ['NPCs', 'npcs', 'entities'],
    ['Interactables', 'interactables', 'interactables'],
    ['Spawn Tables', 'spawn-tables', 'spawn_tables'],
    ['Growth Profiles', 'growth-profiles', 'growth_profiles'],
  ], {
    after: [page('Tutorial: an NPC who talks and sells', '/basic/entities/first-npc'), page('Interaction types', '/basic/entities/interaction-types'), page('Mounts and vehicles', '/basic/entities/mounts'), page('Templates', '/basic/entities/templates'), page('Shared party inventory', '/basic/entities/shared-inventory')],
  }),
  abilitiesAndEffects,
  system('Behaviors', 'behaviors', [
    ['Factions', 'factions', 'factions'],
    ['Combat Scripts', 'combat-scripts', 'modular_combat_scripts'],
    ['Behavior Scripts', 'behavior-scripts', 'modular_behavior_scripts'],
    ['Conversations', 'conversations', 'conversations'],
    ['Trainers', 'trainers', 'trainers'],
    ['Emotes', 'emotes', 'emotes'],
  ]),
  system('Entity Stats', 'entity-stats', [
    ['Stats', 'stats', 'stats'],
    ['Pool', 'pool', 'pool_stats'],
    ['Proficiencies', 'proficiencies', 'proficiencies'],
    ['Trigger Tags', 'trigger-tags', 'trigger_tags'],
    ['Stat Groups', 'stat-groups', 'stat_groups'],
    ['Calculations', 'calculations', 'calculations'],
  ], {
    after: [page('Stat recipes', '/basic/entity-stats/stat-recipes')],
  }),
  system('Types & Groups', 'types-and-groups', [
    ['Damage Types', 'damage-types', 'damage_types'],
    ['School Types', 'school-types', 'school_types'],
    ['Entity Types', 'entity-types', 'entity_tags'],
    ['Entity Tags', 'entity-tags', 'ui_tags'],
    ['Groups', 'groups', 'groups'],
    ['Socket', 'socket', 'socket'],
    ['Random Styles', 'random-styles', 'random_styles'],
    ['Time Styles', 'time-styles', 'time_styles'],
  ]),
  system('Items', 'items', [
    ['Items', 'items', 'items'],
    ['Currency', 'currency', 'currency'],
    ['Loot Tables', 'loot-tables', 'loot_tables'],
    ['Affixes', 'affixes', 'affixes'],
    ['Craft Recipes', 'craft-recipes', 'craft_recipes'],
    ['Craft Schools', 'craft-schools', 'craft_schools'],
    ['Vendors', 'vendors', 'vendors'],
  ], {
    after: [page('Tutorial: your first item and its loot', '/basic/items/first-item'), page('Quest items', '/basic/items/quest-items'), page('Generated items', '/basic/items/item-generation'), page('Loot rules', '/basic/items/loot-rules'), page('Dropped items', '/basic/items/dropped-items'), page('Durability', '/basic/items/durability')],
  }),
  system('Equipment Definitions', 'equipment-definitions', [
    ['Armor Class', 'armor-class', 'armor_class'],
    ['Weapon Class', 'weapon-class', 'weapon_class'],
    ['Equipment Type', 'equipment-type', 'equipment_type'],
    ['Equipment Slot', 'equipment-slot', 'equipment_slot'],
    ['Quality', 'quality', 'quality'],
    ['Set Bonus', 'set-bonus', 'set_bonus'],
  ]),
  system('Entity Assets', 'entity-assets', [
    ['Skeletons', 'skeletons', 'skeletons'],
    ['Interactable Scenes', 'interactable-scenes', 'interactable_scenes'],
    ['Equipment Meshes', 'equipment-meshes', 'equipment'],
    ['Animations', 'animations', 'animations'],
    ['Weapon Profiles', 'weapon-profiles', 'weapon_profiles'],
  ], { after: [page('VFX', '/basic/assets/vfx', { view: 'vfx' })] }),
  system('World Builder', 'assets', [
    ['World Assets', 'world-assets', 'world_assets'],
    ['Fences & Walls', 'fences-and-walls', 'line_styles'],
    ['Cliffs', 'cliffs', 'cliff_styles'],
    ['Paths', 'paths', 'terrain_textures'],
    ['Terrain Textures', 'terrain-textures', 'terrain_textures'],
    ['Foliage', 'foliage', 'foliage'],
    ['Icons', 'icons', 'icons'],
    ['Build Size', 'build-size', 'build_size'],
  ], { after: [page('Supported files and best practice', '/basic/assets/file-types'), page('Walkthrough: from a model to a character', '/basic/assets/walkthrough')] }),
  system('Audio', 'audio', [
    ['Sound Library', 'sound-library', 'audio'],
    ['Music Albums', 'music-albums', 'sound_album'],
    ['Dynamic Music', 'dynamic-music', 'dynamic_music'],
    ['Entity Voices', 'entity-voices', 'entity_voices'],
  ], {
    before: [
      {
        text: 'Guides',
        collapsed: true,
        items: [
          page('About the guides', '/basic/audio/guides/'),
          page('1. Import your audio', '/basic/audio/guides/import-your-audio'),
          page('2. Choosing file types', '/basic/audio/guides/choosing-file-types'),
          page('3. How audio is chosen', '/basic/audio/guides/how-audio-is-chosen'),
          page('4. Your first music album', '/basic/audio/guides/your-first-music-album'),
          page('5. A boss fight with dynamic music', '/basic/audio/guides/a-boss-fight-with-dynamic-music'),
          page('6. Music that follows the story', '/basic/audio/guides/music-that-follows-the-story'),
          page('7. A voice for your creatures', '/basic/audio/guides/a-voice-for-your-creatures'),
          page('8. Day and night', '/basic/audio/guides/day-and-night'),
        ],
      },
    ],
    after: [page('Sound variation', '/basic/audio/sound-variation'), page('Sound layers', '/basic/world/sound-layers'), page('3D sounds', '/basic/world/3d-sounds'), page('Audio zones', '/basic/world/audio-zones')],
  }),
  system('Game Settings', 'game-settings', [
    ['Game Settings', 'settings', 'settings'],
    ['Gameplay Config', 'gameplay-config', 'gameplay_config'],
    ['Character Creation', 'character-creation', 'character_creation_config'],
    ['Collision Layers', 'collision-layers', 'collision_layers'],
    ['Chat', 'chat', 'chat'],
    ['Terrain Settings', 'terrain-settings', 'terrain_settings'],
    ['UI Settings', 'ui-settings', 'ui_settings'],
    ['Localization', 'localization', 'localization'],
  ], { after: [page('Controller & Camera', '/basic/game-settings/controller-and-camera'), page('Party Management', '/basic/game-settings/gameplay-party'), page('Leveling and experience', '/basic/game-settings/leveling-and-experience'), page('Combat rules', '/basic/game-settings/gameplay-combat'), page('Hit Rules', '/basic/game-settings/hit-rules'), page('Action bars and keybinds', '/basic/game-settings/action-bars-and-keybinds'), page('Panel keys', '/basic/game-settings/panel-keys')] }),
]

// The interface: the scenes of the game's UI
const userInterface = {
  text: 'User Interface',
  collapsed: true,
  items: [
    page('Overview', '/basic/user-interface/', { title: 'User Interface' }),
    page('Loading Screen', '/basic/user-interface/loading-screen'),
    page('Main Menu', '/basic/user-interface/main-menu'),
    page('Character Creation screen', '/basic/user-interface/character-creation'),
    {
      text: 'In Game',
      collapsed: true,
      items: [
        page('In Game', '/basic/user-interface/in-game'),
        page('HUD', '/basic/user-interface/hud'),
        page('Action bar', '/basic/user-interface/action-bar'),
        page('Interaction Panels', '/basic/user-interface/interaction-panels'),
        page('UI Panels', '/basic/user-interface/ui-panels'),
      ],
    },
    page('Tooltips', '/basic/user-interface/tooltips'),
    page('Nameplates', '/basic/user-interface/nameplates'),
    page('Messages and popups', '/basic/user-interface/messages-and-popups'),
  ],
}

basicSystems.push(userInterface)

const sharedSystems = {
  text: 'Shared systems',
  collapsed: true,
  items: [
    page('Overview', '/basic/shared-systems/', { title: 'Shared systems' }),
    page('Triggers, conditions and actions', '/basic/shared-systems/triggers-conditions-actions'),
    page('Requirements', '/basic/shared-systems/requirements'),
    page('Inventories', '/basic/shared-systems/inventories'),
    page('Conditions', '/basic/shared-systems/conditions'),
    page('Groups', '/basic/shared-systems/groups'),
    page('Rewards', '/basic/shared-systems/rewards'),
    page('Skill tiers and specializations', '/basic/shared-systems/skill-tiers-and-specializations'),
    page('Text tokens', '/basic/shared-systems/text-tokens'),
    page('Clocks', '/basic/shared-systems/clocks'),
    page('Growth', '/basic/shared-systems/growth'),
    page('Formulas', '/basic/shared-systems/formulas'),
  ],
}

// A system of the advanced section that has a page for each of its classes (the list is made by scripts/scan-classes.mjs)
function classSystem(text, slug, groups) {
  return {
    text,
    collapsed: true,
    items: [
      page('Overview', `/advanced/${slug}/`, { title: `${text}: how it is built` }),
      ...groups.map(group => ({
        text: group.text,
        collapsed: true,
        items: group.classes.map(c => page(c.name, `/advanced/${slug}/${group.slug}/${kebab(c.name)}`, { title: c.name })),
      })),
    ],
  }
}

// Puts hand-written pages after the overview of a class system
function withPages(group, pages) {
  return { ...group, items: [group.items[0], ...pages, ...group.items.slice(1)] }
}

// Data and the Database: the overview, the generated table of types, the asset libraries, and a page for each class
const dataAndDatabase = {
  text: 'Data and the Database',
  collapsed: true,
  items: [
    page('Overview', '/advanced/data-and-database/', { title: 'Data and the Database' }),
    page('Database types', '/advanced/data-and-database/database-types'),
    page('Asset databases', '/advanced/data-and-database/asset-databases'),
    ...databaseClasses.map(group => ({
      text: group.text,
      collapsed: true,
      items: group.classes.map(c => page(c.name, `/advanced/data-and-database/${group.slug}/${kebab(c.name)}`, { title: c.name })),
    })),
  ],
}

// Shared systems (advanced): a page for each system and a page for each of its classes
const sharedGroups = Object.fromEntries(sharedClasses.map(g => [g.slug, g]))
const sharedClassItems = group => group.classes.map(c => page(c.name, `/advanced/shared-systems/${group.slug}/${kebab(c.name)}`, { title: c.name }))
function sharedSystem(text, slug, groupSlugs) {
  const groups = groupSlugs.map(g => sharedGroups[g])
  return {
    text,
    collapsed: true,
    items: [
      page('How it is built', `/advanced/shared-systems/${slug}`, { title: `${text}: how it is built` }),
      ...(groups.length === 1
        ? sharedClassItems(groups[0])
        : groups.map(group => ({ text: group.text, collapsed: true, items: sharedClassItems(group) }))),
    ],
  }
}
const advancedShared = {
  text: 'Shared systems',
  collapsed: true,
  items: [
    page('Overview', '/advanced/shared-systems/', { title: 'Shared systems: how they are built' }),
    sharedSystem('Requirements', 'requirements', ['requirements']),
    sharedSystem('Conditions', 'conditions', ['condition-bases', 'entity-conditions', 'encounter-conditions', 'event-conditions', 'general-conditions', 'spawner-conditions']),
    sharedSystem('Rewards', 'rewards', ['rewards']),
    sharedSystem('Groups', 'groups', ['groups']),
    sharedSystem('Text tokens', 'text-tokens', ['text-tokens']),
    sharedSystem('Random numbers', 'random-numbers', ['random-numbers']),
    sharedSystem('Random styles', 'random-styles', ['random-styles']),
    sharedSystem('Time styles', 'time-styles', ['time-styles']),
    sharedSystem('Formulas', 'formulas', ['formulas', 'formula-support', 'diminishing-returns']),
  ],
}

// Entity Stats (advanced): the hand-written pages, then a page for each class
const advancedEntityStats = {
  text: 'Entity Stats',
  collapsed: true,
  items: [
    page('Overview', '/advanced/entity-stats/', { title: 'Entity Stats: how they are built' }),
    page('Stat effects', '/advanced/entity-stats/stat-effects', { title: 'Stat effects: how they work' }),
    page('The hit and heal pipeline', '/advanced/entity-stats/pipeline', { title: 'The hit and heal pipeline' }),
    page('Pools and damage layers', '/advanced/entity-stats/pools', { title: 'Pools and damage layers' }),
    page('Growth, core stats and gain channels', '/advanced/entity-stats/growth-and-core-stats', { title: 'Growth, core stats and gain channels' }),
    page('Trigger tags and stat groups', '/advanced/entity-stats/trigger-tags-and-stat-groups', { title: 'Trigger tags and stat groups: how they are built' }),
    page('Proficiencies', '/advanced/entity-stats/proficiencies', { title: 'Proficiencies: how they are built' }),
    ...statClasses.map(group => ({
      text: group.text,
      collapsed: true,
      items: group.classes.map(c => page(c.name, `/advanced/entity-stats/${group.slug}/${kebab(c.name)}`, { title: c.name })),
    })),
  ],
}

// World: the overview and the tools of the 3D viewport
const worldAdvanced = {
  text: 'World',
  collapsed: true,
  items: [
    page('Overview', '/advanced/world/', { title: 'World: how it is built' }),
    page('Placing objects', '/advanced/world/add-object', { title: 'Placing objects: how it is built' }),
    page('The Unique Object tool', '/advanced/world/unique-object-tool', { title: 'The Unique Object tool: how it is built' }),
    page('Trigger areas', '/advanced/world/trigger-areas', { title: 'Trigger areas: how they are built' }),
    page('Zones', '/advanced/world/zones', { title: 'Zones: how they are built' }),
    page('Spawn tables', '/advanced/world/spawn-tables', { title: 'Spawn tables: how they are built' }),
    page('Spawners', '/advanced/world/spawners', { title: 'Spawners: how they are built' }),
    page('Movement volumes', '/advanced/world/movement-volumes', { title: 'Movement volumes: how they are built' }),
    page('Audio zones', '/advanced/world/audio-zones', { title: 'Audio zones: how they are built' }),
    page('Your own volumes', '/advanced/world/custom-volumes'),
    page('Encounters', '/advanced/world/encounters', { title: 'Encounters: how they are built' }),
    page('Terrain', '/advanced/world/terrain', { title: 'Terrain: how it is built' }),
    page('Ground weather', '/advanced/world/ground-weather', { title: 'Ground weather: how it is built' }),
    page('Weather, shelters and sound', '/advanced/world/weather-shelter-sound', { title: 'Weather, shelters and sound: how they are built' }),
    page('Terrain streaming', '/advanced/world/terrain-streaming', { title: 'Terrain streaming: how it is built' }),
    page('Terrain providers', '/advanced/world/terrain-providers', { title: 'Terrain providers: how they are built' }),
  ],
}

// The same systems in the advanced section: how they are built
const advancedSystems = [
  ['World', 'world'], ['Events & Quests', 'events-and-quests'], ['Entities', 'entities'], ['Abilities & Effects', 'abilities-and-effects'],
  ['Behaviors', 'behaviors'], ['Entity Stats', 'entity-stats'], ['Types & Groups', 'types-and-groups'], ['Items', 'items'],
  ['Equipment Definitions', 'equipment-definitions'], ['Assets', 'assets'], ['Game Settings', 'game-settings'],
  ['User Interface', 'user-interface'], ['Managers', 'managers'], ['Editor (for tool authors)', 'editor'],
].map(([text, slug]) => slug === 'abilities-and-effects'
  ? withPages(classSystem(text, slug, abilitiesAndEffectsClasses), [page('Ability ranks', '/advanced/abilities-and-effects/ranks', { title: 'Ability ranks: how they are built' }), page('The effect amount', '/advanced/abilities-and-effects/effect-amount', { title: 'The effect amount: how it is built' }),page('Immunities', '/advanced/abilities-and-effects/immunities', { title: 'Immunities: how they are built' }), page('Skill trees', '/advanced/abilities-and-effects/skill-trees', { title: 'Skill trees: how they are built' })])
  : slug === 'world'
  ? { ...worldAdvanced, items: [...worldAdvanced.items, ...classSystem(text, slug, worldClasses).items.slice(1)] }
  : slug === 'events-and-quests'
  ? classSystem(text, slug, eventClasses)
  : slug === 'entity-stats'
  ? advancedEntityStats
  : slug === 'items'
  ? withPages(classSystem(text, slug, itemClasses), [page('Generated items', '/advanced/items/generation', { title: 'Generated items: how they are built' }), page('Loot', '/advanced/items/loot', { title: 'Loot: how it is built' }), page('Dropped items', '/advanced/items/dropped-items', { title: 'Dropped items: how they are built' }), page('Durability', '/advanced/items/durability', { title: 'Durability: how it is built' }), page('Trainers, tiers and professions', '/advanced/items/trainers', { title: 'Trainers, tiers and professions: how they are built' }), page('Inventories', '/advanced/items/inventories', { title: 'Inventories: how they are built' })])
  : slug === 'entities'
  ? withPages(classSystem(text, slug, entityClasses), [page('Mounts and vehicles', '/advanced/entities/mounts', { title: 'Mounts and vehicles: how they are built' })])
  : slug === 'behaviors'
  ? classSystem(text, slug, behaviorClasses)
  : slug === 'equipment-definitions'
  ? classSystem(text, slug, equipmentClasses)
  : slug === 'assets'
  ? withPages(classSystem(text, slug, assetClasses), [page('The mesh pipeline and the asset editors', '/advanced/assets/mesh-pipeline', { title: 'The mesh pipeline and the asset editors' })])
  : slug === 'game-settings'
  ? classSystem(text, slug, gameSettingsClasses)
  : slug === 'user-interface'
  ? withPages(classSystem(text, slug, userInterfaceClasses), [page('Building your own scene', '/advanced/user-interface/building-your-own', { title: 'Building your own interface scene' }), page('What each scene needs', '/advanced/user-interface/scene-contracts', { title: 'Interface scenes: what each script needs' })])
  : slug === 'managers'
  ? classSystem(text, slug, managerClasses)
  : slug === 'editor'
  ? classSystem(text, slug, editorClasses)
  : page(text, `/advanced/${slug}/`, { title: `${text}: how it is built` }))

export const sidebar = [
  {
    text: 'General',
    collapsed: true,
    items: [
      page('Introduction', '/general/'),
      page('Using the template project', '/general/template'),
      page('Adding the addon to your project', '/general/adding-the-addon'),
      page('The editor at a glance', '/general/editor-tour'),
      page('Exporting your game', '/general/exporting'),
      page('Troubleshooting', '/general/troubleshooting'),
    ],
  },
  {
    text: 'Basic',
    collapsed: true,
    items: [
      page('About the basic guide', '/basic/', { title: 'Basic' }),
      page('Keywords', '/basic/keywords'),
      page('The Database', '/basic/database'),
      sharedSystems,
      { text: 'Systems', collapsed: false, items: basicSystems },
    ],
  },
  {
    text: 'Advanced',
    collapsed: true,
    items: [
      page('About the advanced section', '/advanced/', { title: 'Advanced' }),
      page('Architecture', '/advanced/architecture'),
      page('Definitions and instances', '/advanced/definitions-and-instances', { title: 'Definitions and instances' }),
      page('Pooling', '/advanced/pooling', { title: 'Pooling' }),
      page('The game host and managers', '/advanced/game-host'),
      dataAndDatabase,
      page('Save and load', '/advanced/save-and-load'),
      page('Cloud saves', '/advanced/cloud-saves'),
      page('Extending the toolkit', '/advanced/extending'),
      advancedShared,
      { text: 'Systems', collapsed: true, items: advancedSystems },
    ],
  },
  {
    text: 'Planned',
    collapsed: true,
    items: [
      page('About the planned features', '/planned/', { title: 'Planned features' }),
      page('Flying', '/planned/flying'),
      page('The World Builder', '/planned/world-builder'),
      page('Localization', '/planned/localization'),
      page('Chat box and messages', '/planned/chat-box'),
      page('Zones', '/planned/zones'),
      page('Spawners', '/planned/spawners'),
      page('The NPC behavior tool', '/planned/npc-behaviour-tool'),
    ],
  },
]

// Every page with its link, for the scripts
export function allPages(items = sidebar) {
  const pages = []
  for (const item of items) {
    if (item.link) pages.push(item)
    if (item.items) pages.push(...allPages(item.items))
  }
  return pages
}
