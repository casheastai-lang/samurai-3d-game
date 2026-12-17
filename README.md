# Ronin's Road — samurai-3d-game

A 3D samurai action game that runs in the browser (Three.js). Travel the road north from town to town,
fight bandits and demons, spend your gold at each town's shop, and defeat Shuten-doji, the Demon King.

## Play

The game uses ES modules, so serve the folder over HTTP rather than opening the file directly:

```sh
npx http-server -p 8080 .     # or: python3 -m http.server 8080
```

Then open http://localhost:8080. It also works as-is on GitHub Pages. Three.js is vendored in `vendor/`,
so no install or internet connection is needed.

### Main menu

The game opens on a main menu:
- **Continue** picks up your saved game.
- **Chapter 1 · The Tokaido Road** starts a new journey at Quest 1 in Sakura Village.
- **Chapter 2 · A New Life** stays locked until you defeat the Demon King in Chapter 1.
- **Esc** (or the ☰ Menu button) pauses the game: resume, save, go back to the main menu or start a new game.
- **Graphics** sets Low, Medium or High. G switches it in game, and the game drops a level by itself if it is running slowly.
  To keep High smooth, the game only draws what you can see: the ground is cut into tiles, towns hidden in the fog are skipped, hidden objects cost nothing, and shadows redraw every other frame.

Chapter 1 has ten quests, shown at the top of the screen with a gold and XP reward for each:
1. Talk to the elder.
2. Defeat three bandits.
3. Reach Kawaguchi.
4. Defeat the Kage master.
5. Buy a better sword.
6. Reach Miyako.
7. Defeat an oni captain.
8. Reach Kurogane.
9. Reach Hagane.
10. Defeat Shuten-doji.

## Controls

| Key | Action |
| --- | --- |
| W A S D | Move (relative to the camera) |
| Mouse | Look around (click the game first). Wheel zooms |
| Left click / J | Slash. Keep pressing for a 3-hit combo. From the scabbard, the first cut is a fast quick-draw (iai) that hits harder |
| Right click / K | Heavy strike: breaks the guard of big demons |
| Q (hold) | Block. Press it just before a hit lands to **parry**: no damage, the enemy is stunned, and shurikens fly back |
| X | Iaijutsu, Thousand Cuts (full Ki): time stops, you flash through up to 8 nearby foes, then sheathe your sword and every cut lands at once |
| Tab | Lock on to an enemy |
| Space | Jump. Also clears ground slams |
| F | Dodge roll (brief invulnerability) |
| Shift | Sprint |
| E | Talk, trade, pray at shrines, open chests |
| 1 / 2 | Drink a healing potion / elixir |
| I | Inventory: swap swords and outfits |
| M / H / G | World map / help / graphics quality (High → Medium → Low) |

## The journey

The road is about 2.7 km long, and each stretch is longer and more dangerous than the one before. Every two villages there is a great walled city:

| Stop | Kind | The road beyond |
| --- | --- | --- |
| Sakura Village | village | Bamboo Road: bandits, red oni, Kage Hideout |
| Kawaguchi | village | Riverlands, Mist Fang Camp |
| **Miyako, the Capital** | city (Forge of Masamune: **Kogarasu-maru**) | Capital Plains |
| Ishiyama | village | Stone Pass, Iron Shadow Fort |
| Tsukimura | village | Moonlit Forest |
| **Kurogane Castle City** | city | Frost Pass: snow, frozen pines |
| Yukimura | snowy village | Firefly Marsh, Black Lotus Stronghold |
| Hotarumura | village | Iron Valley |
| **Hagane, the Last Citadel** | city (Black Iron Forge: **Dojigiri Yasutsuna**) | Ashen Wastes, then the Demon King |

Three hidden hamlets sit at the end of side trails off the main road: Takenoko (bamboo grove), Kirigamine (snowy mountain) and Minato (fishing village). Each has its own shop and shrine.

**Villages** have two rings of houses and white kura storehouses, a well, a bamboo fence, torii gates, lanterns and rice paddies.
**Cities** are walled and laid out on a grid of paved streets you can walk, with lanterns at every crossing. Each has:
- a market avenue;
- a castle compound with an inner wall, a moat and an arched bridge;
- a temple quarter with a hall and a five-storey pagoda;
- a garden with a pond and bridge.

Every shop also sells armor, charms, potions and six outfits: Wandering Ronin, Crimson Samurai, Shadow Ninja, White Wolf, Demon Hunter and Golden Shogun.

### After the Demon King: a new life

Beating Shuten-doji isn't the end. With his last breath he curses you, and you wake as a **six-year-old child** on an island in another world.
Five villages live there around a great sacred tree at the Crossroads, each guarded by six ninjas and watchtowers. They are very far apart:
- each village is 1.6 km from the tree;
- neighboring villages are about 1.9 km apart;
- villages across the island are about 3 km apart.

The long roads between them are roamed by imp gangs and wild oni, so travel by shrine once you have found a village.
Pick the village that raises you; its gift lasts your whole life:

| Village | Element | Gift | Heirloom blade at 16 |
| --- | --- | --- | --- |
| Kagemura | Shadow | Run 10% faster, longer dodge rolls | Kagekiri (demonbane) |
| Homuramura | Fire | +15% damage | Homura (burn) |
| Kinmura | Golden | +50% gold | Kinryu (shock) |
| Koorimura | Ice | Take 15% less damage | Hyoga (frost) |
| Mizumura | Water | Health slowly heals on its own | Suigetsu (leech) |

You grow up at the **Academy**: ten school years from age 6 to 15, with three academy missions each, 30 in all.
Finish a year's three missions and you have a birthday, growing a little taller. The tracker under the minimap shows your age and your current mission.
Missions include:
- running the glowing ring course and the gate run;
- striking dummies, hitting targets and jump practice;
- blocking, parrying and rolling against a classmate, and sparring matches;
- using your village art and meditating at the village monument;
- fetching water, gathering herbs and carrying letters to other villages;
- hunting imps and oni.

Year ten is the final exam; pass it and you graduate at 16.

At 16 the elder holds your coming-of-age ceremony and gives you the village's heirloom blade. Then the **Echo of Shuten-doji** wakes beneath the sacred tree, and you finish what you started.
After that your life goes on: take jobs for gold and grow old in your village. Your hair turns gray at 45.

The five villages are huge: five rings of houses, two lantern-lit ring streets, a general store and a smithy.
Paths link every village to the Crossroads, to its neighbors, to the two villages across the island, and out to the coast.

Your home is in your village: talk to your family by the door, go inside, and sleep in your futon to heal and save.

### Village arts

Each village teaches its own power. Your sensei teaches it to you at age 8; press **V** to use it. Arts grow stronger as you grow up.

| Village | Art (V) | What it does |
| --- | --- | --- |
| Shadow | Shadow Step | Vanish and strike the nearest foe from behind; nearby foes lose sight of you |
| Fire | Flame Burst | A ring of fire burns every foe around you |
| Golden | Golden Thunder | Lightning strikes up to five foes |
| Ice | Frost Nova | Freezes every foe around you for a few seconds |
| Water | Healing Tide | A wave hurls foes away and heals a third of your health |

### The Academy, your squad and ranked missions

Every village has an **Academy**: an open training yard with dummies, straw targets and a weapon rack, run by its own master. Each academy mission passed raises your max health by 3.

**You get no real sword until you graduate.** Until then you train with an oak bokken, and shops won't sell you weapons.
Graduating gives you a steel katana and assigns you to a **squad**: two classmates who travel and fight beside you and grow up with you.
The academy master then hands out **squad missions**:
- **D rank:** find the runaway cat, or clear imps from the fields.
- **C rank:** escort a merchant to another village (and survive the ambush).
- **B rank:** hunt oni in the far wilds.
- **A rank:** stop a rogue ninja and his gang.
- **S rank:** slay a demon warlord before he reaches a village. The reward is Raikiri, the Lightning Cutter.

New ranks unlock as your squad finishes missions. You also need to graduate before your coming-of-age ceremony at 16.

### Rivals, missions and allies

From age 14 the other four villages are your **rivals**. Their gate guards attack you, and their shops and shrines turn you away.
Messengers carrying a letter are let through.

An envoy from every village waits under the sacred tree at the Crossroads. Their missions win a village over:
1. **Clear the wilds:** drive off the oni near their village. This brings **peace**, and their guards stand down.
2. **A gift:** bring 150 gold to their elder.
3. **Duel of honor:** defeat their champion under the tree. The village becomes your **ally**.

Allies give you 20% off in their shops. Their envoy will also lend you a **warrior who travels with you and fights at your side**.
Allied envoys keep offering missions for gold. The map (M) shows where you stand with every village.

### Going inside houses

Every house in every village and city has a door. Walk up to it and press **E** to go inside.
Inside you'll find a farmhouse with a sunken hearth, or a merchant's house with a tea table, a scroll alcove and a gold folding screen.
Search the cupboard in each house once for gold or potions. Press E at the door to step back outside.

### Ninja bases and demon fortresses

Each region has a walled ninja base off the road. Ninjas are fast, dodge your attacks and throw shurikens, so block or parry them.
Defeat the base's **ninja master** to break the seal on its portal. The portal leads to a **demon fortress** on a lava island.
Each fortress has a warlord who guards a chest. The chests hold four swords you can't buy: Shadowfang, Blood Moon, Celestial Blade and Yamata Dragonblade.

### Fighting styles

Pick a style in the character creator (change it anytime from the inventory, I):

| Style | Fighting | Special (X, full Ki) |
| --- | --- | --- |
| Two-Handed Samurai | Katana in both hands, heavier cuts, quick-draw from the scabbard | **Thousand Cuts**: flash through up to 8 foes, every cut lands on the sheathing click |
| One-Handed Swordsman | Sword in one hand: 4-hit combos, faster swings, cheaper dodges, lighter blows | **Whirlwind Dance**: a storm of spinning slashes around you, ending in a big finisher |
| Archer | Yumi bow. Click to shoot (auto-aims at the enemy you face), right-click for a piercing power shot | **Rain of Arrows**: a volley falls over a whole area |

Archers buy bows in town shops: Bamboo Yumi, Lacquered Yumi, Shigeto-yumi (frost), Raiden Bow (shock) and Hamaya (demonbane, Kurogane only).

### Your samurai and the bosses

A new journey opens the character creator: skin tone, hair, robe, hakama, scarf and headwear. Open it again anytime from the inventory (I).

Before each boss fight (ninja masters, demon warlords and the Demon King) the boss speaks first and you pick a reply:
- **Bow**: start the duel with a full Ki bar.
- **Taunt**: the boss hits 25% harder, takes 25% more damage and drops 60% more gold.
- **Ask how they fight**: hear a hint about their moves, then choose again.

### How enemies fight

Every enemy has a moveset. Every attack is telegraphed: the enemy glows as it winds up, a **!** warns of lunges and leaps, and a red ring on the ground marks a slam.
Slams and stomps can't be blocked, so jump or roll. Some heavy moves (charges, slams) have armor, so hitting the enemy won't interrupt them.

| Enemy | Moves |
| --- | --- |
| Bandits | Slash, double slash, running lunge |
| Ninjas and ninja guards | Quick slash, shuriken, leap strike (they keep their distance and throw) |
| Ninja masters | Flurry, fans of shuriken, leap strike, feints |
| Red / blue oni, wild oni | Overhead smash, wide sweep, stomp; blue oni also charge with their shoulder |
| Oni captains | Three-hit combo, smash, stomp, shoulder charge |
| Warlords | Combo, sweep, armored slam, charge |
| Demon King and his Echo | Combo, sweep, great slam, unstoppable charge |
| Imps | Bite and pounce |
| Champions | Flurry, lunge, feints |

Groups fight like a real gang: only two ordinary enemies attack you at once, while the rest circle and wait for an opening.

### Anime look

The game is drawn like an anime:
- **Cel shading:** sunlight falls in crisp bands of shadow, light and highlight.
- **Rim light:** a soft glow catches the edges of characters and walls.
- **Ink outlines:** traced around every shape from the depth buffer. They fade with distance and skip the grass.
- **Color:** vivid colors with cool shadows and warm highlights.
- **Atmosphere:** god rays stream from the sun past trees and buildings, mist pools low in the valleys, and distant hills fade into the sky.
- **Sky:** crisp anime clouds drift overhead wherever you are.
- **Camera:** it pulls in front of walls and roofs instead of clipping inside them.
- **Characters:** big anime eyes, and hairstyles you choose in the creator (topknot, spiky, short, long, ponytail).
- **Forehead protectors:** Academy graduates and their squads wear one, engraved with their village's symbol.

When the Demon King's curse sends you to the new world, the character creator opens so you can design your new self.

### Fire and smoke

All fire is real volumetric flame (ray-marched): a white-hot core fading to deep red tips, with turbulence that grows as it rises.
- **Flame Burst** (Fire village art) throws up a wall of fire in separate tongues, with a fire whirl spiralling up from where you stand.
- **Burning enemies** catch real flames and trail smoke and embers.
- **Campfires, braziers, lava pools and the forge** smoke and spark.

The smoke is charcoal, lit only by the fire. Embers cool from yellow-white to red, then drift down as grey ash.
Hot air shimmers with heat haze (on High graphics), and grass near the fire chars black while its tips smoulder.
Screen flashes are soft and never come more than three times a second.

### Rules

- **Towns are safe.** Demons won't follow you inside.
- **Shrines** heal you, save your progress, set your respawn point, and let you fast-travel to any town you've found.
- **Your katana rests in its scabbard** when you're not fighting. Attacking or blocking draws it; after a few calm seconds you sheathe it again.
- **Combos** add up to +30% damage. Landing hits, parrying and deflecting fill your Ki.
- **Dying** sends you back to your last shrine and costs 30% of your gold.
- **The Demon King** charges and slams the ground; neither can be blocked, so jump or roll. At half health he becomes enraged and calls in more oni.

Progress is saved in the browser's localStorage.

## Code

- `index.html`, `style.css`: page and HUD
- `src/data.js`: road, towns, bases, enemies, swords, outfits and shop items
- `src/models.js`: procedural low-poly characters, swords, buildings, portals
- `src/world.js`: terrain, lakes, sky, grass and trees with wind, towns, ninja bases, demon fortresses
- `src/textures.js`: procedural textures (plaster, wood, roof tiles, stone, shoji, fabric, bark, water ripples)
- `src/fx.js`: particles, sword trails, lightning, ambient petals and embers
- `src/anime.js`: cel-shading patch, rim light, and the ink-outline render pass
- `src/fireVfx.js`: ray-marched flames, fire walls and whirls, charcoal smoke, cooling embers, heat haze, smouldering grass, flash limiter
- `src/enemyMoves.js`: enemy moves as data (telegraph, active windows, recovery, contact shapes), movesets, move selection, contact checks and content validation
- `tests/`: automated tests for the enemy move system (`node --test tests/*.test.mjs`)
- `src/main.js`: player, combat, enemy AI, shurikens, portals, shops, inventory, UI
- `vendor/`: Three.js and its bloom post-processing add-ons
