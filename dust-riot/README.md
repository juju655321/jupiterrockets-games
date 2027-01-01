# Dust Riot

[Play the hosted game](https://dust-riot-rally-07x.juju655321.chatgpt.site/)

A desktop browser rally game with a 12 km dune course, 20 vehicle choices across four classes, solo duels, ten-driver Battle Royale and friend rooms. Open **How to play** for keyboard and controller bindings.

![Outlaw on the dune stage](Dust-Riot-4K.jpg)

## Garage and suspension

Switch classes with **Q / E** or the controller bumpers. Use left and right to choose a vehicle. Hosts set the class for the entire room. Every class has five choices with separate tuning and records.

- **Dune Beetles** favor grip. Quicksilver is the chrome #526 with blue coils.
- **Apex** trades some grip for top speed. Aurum has a bronze finish and gold coils.
- **Raid** includes Ranger with a roof rack and spare, the lighter Sprint, the white and blue Atlas #09 with a light bar, and the Circuit and Glacier electric prototypes.
- **Originals** keeps the original five buggies and their progress.

In a race, press **C** twice for close chase. The first press gives a wider view and the third returns to standard chase. Leave the track to cut across the sand and follow the warning arrow back. Recovery is manual with **R** or Select. Deep sand slows the vehicle.


Press **U** in the garage or tap D-pad up. Pick one of six shock colors per buggy. Each color is saved in this browser and stays visible to you in online rooms. **Test** runs the selected kit over a jump, even before it unlocks. Press **T** for slow motion, **R** to replay or **P** for photo mode.

The chase view shows more of the dunes. The articulated wheel rigs drive the local contact shadows, ruts and sand spray. Airborne wheels stop leaving tracks until they touch down again. Cosmetic settings leave the multiplayer rules unchanged.

## Battle Royale

![Nitrous on the Battle Royale grid](Dust-Riot-Nitro.jpg)

Press Enter or controller Start for Battle Royale. Each driver has one life. Every kilometre the leader clears eliminates last place. Standard racing remains available in the garage and friend rooms.

Hold Shift or the bottom face button while accelerating for nitrous. A clean landing can replenish up to 12% of your tank. Burning drums on the shoulders mark the route and do no damage.

Open **Suspension** with U or D-pad up. Each buggy unlocks Sport at 3 km and Long travel at 12 km, counted on a finish or elimination. Test any kit in the garage before unlocking it. Friend rooms use stock shocks for everyone.

## Firestorm

Hold **Space** or the left face button to fire. In every class, cars 1 and 4 have twin guns, 2 and 5 have a heavy hood-mounted machine gun and 3 has a rocket launcher. Each MG belt holds 36 rounds. Drive through orange Fury pickups to gain faster fire for the run, then unlimited rounds for eight seconds. Extra pickups renew the eight-second burst. Rockets have splash damage and reload in 3.2 seconds, or 2.2 seconds under Fury. Aim at rivals or red fuel drums on the track. Watch the blast radius if you are close. Use **Q / E** for side rams.

Carry a single special weapon for up to seven seconds. Press **X** on the keyboard or **click the left stick** to use it. The first bomb is 42 m from the start on the left.

- **Bomb** arcs toward a rival ahead and damages cars within 10 m of impact.
- **EMP** weakens acceleration and interrupts nitrous and weapons for 1.65 seconds within 25 m.
- **Smoke** disrupts targeting for four seconds.

Green crates restore up to 50 armor and repair visible wear. Blue shields block damage for eight seconds. A catastrophic collision or a loss of all armor destroys the car and throws the driver clear. A duel gives you three lives with a 2.25 second repair after each surviving wreck.

The Ultra graphics option targets up to 3840 × 2160. Auto adjusts resolution for performance. The simplified fallback has fewer effects. Refresh all clients together before starting a room after updating.

## Field repair prototype

[Deploy 42](https://dust-riot-rally-07x.juju655321.chatgpt.site/repair?crew=1) opens a separate 900 m track. From the garage press G or click the right stick to get there. Start at 19 armor with 42 stowed. Press **H**, tap the **left bumper** or choose **Deploy 42** to watch him crawl across the moving Atlas with his rubber mallet. Repeat to recall him. Partial repairs carry over. Press Start or P for manual first-person control. Sound activates on a click or keypress. In a race the bumper still rams left.

[Take direct control of 42](https://dust-riot-rally-07x.juju655321.chatgpt.site/repair?pilot=1) or press **Pilot 42** on the demo. The car drives itself. Walk across the hood, roof and rear deck. The white arrow on the map shows your position and heading. Face an orange dot and look down until the ring lights up. Each plate needs three separate hits. A miss uses a swing. The car keeps driving across loops, even when the bot finishes. **Reset** starts a fresh repair.

| Manual action | Keyboard | 8BitDo Pro 2 in standard layout |
| --- | --- | --- |
| Enter pilot mode | P | Start |
| Walk | WASD | Left stick or D-pad |
| Look | Arrow keys or drag | Right stick |
| Recenter | F | Click right stick |
| Single hit | Space | RT or bottom face |
| Drive or redeploy | B | Right face |
| Drive | WASD | Left stick and triggers |

Phone players can tap **Layout** to cycle through Swipe, Twin and Lefty. Swipe uses a movement stick and drag to look. Twin has a dedicated second stick. Lefty mirrors Swipe. Tap **Hammer** once per blow. Tap **Drive** to steer with the movement stick and push up for gas or pull back to brake. Play in landscape for a wider view. Lite mode uses a flat perspective deck and a forward-facing road backdrop.

### Guided demo

[Try the 900 m repair loop](https://dust-riot-rally-07x.juju655321.chatgpt.site/repair.html). It runs separately from races, rooms and saved progress. A damaged Atlas starts at 19 armor and auto-drives while the mechanic walks between three hood panels. Each needs three hits. Click **Start repair** for the first panel. Click the orange repair button twice more to finish the other two panels. The named buttons let you choose the order. A quick Space tap delivers one hit. A long press will keep hammering. Press **Sound off** to enable the hammer and engine audio.

| Action | Keyboard | Standard gamepad |
| --- | --- | --- |
| Try from 19 armor | Enter or R | Start enters manual mode |
| Move between panels | A / D | Left stick or D-pad |
| Check the road | Hold W | Right stick up |
| Hammer | Hold Space | Hold bottom face |
| Toggle exterior and robot view | C | Top face |
| Take the wheel or redeploy bot | B | Right face |
| Drive | WASD | Left stick and triggers |
| Watch demo again | V | Replay demo on screen |

This short loop uses assisted steering along the course, scripted passing traffic and a reset at 900 m. On slow devices and systems without WebGL 2, [Lite mode](https://dust-riot-rally-07x.juju655321.chatgpt.site/repair?lite=1) uses rendered poses with the animated road and the same controls. Partial manual repairs carry over to the next loop. The prototype uses the regular vehicle and terrain renderer. Its controls and repairs are local to the loop.

## Wreck effects

The main game renders expanding fuel pockets, streams of soot and a rolling cloud of dust. Each major explosion throws 27 fragments. A fixed pool recycles the oldest pieces after six simultaneous bursts.

## Run the backup

The published build and its local assets are in `dist/`. Serve that directory from a static web host or start a local server from this project directory.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Visit [localhost](http://127.0.0.1:8000/). Use HTTPS when hosting for friends. Online rooms use PeerJS and direct peer connections. Solo racing works without the room service. Settings and records live in each player's browser.

## Develop and test

Use a recent Node.js LTS release with npm. Run these commands inside `dust-riot/`.

```sh
npm ci
npm test
npm run build
```

Edit the JavaScript modules in `src/` and the HTML and CSS in `dist/`. The build generates `dist/race.js`. Keep the other files in `dist/` when rebuilding. They include textures, fonts, license notices and the two supplied music tracks.

To create the self-contained desktop file, run `python3 portable.py`. This bundles the current build and assets into `Dust-Riot-Firestorm.html`.
