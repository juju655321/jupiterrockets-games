# Dust Riot

[Play the hosted game](https://dust-riot-rally-07x.juju655321.chatgpt.site/)

A desktop browser rally game with a 12 km dune course, five buggies, solo duels, ten-driver Battle Royale and friend rooms. Open **How to play** for keyboard and controller bindings.

![Outlaw on the dune stage](Dust-Riot-4K.jpg)

## Garage and suspension

Press **U** in the garage or tap D-pad up. Pick one of six shock colors per buggy. Each color is saved in this browser and stays visible to you in online rooms. **Test** runs the selected kit over a jump, even before it unlocks. Press **T** for slow motion, **R** to replay or **P** for photo mode.

The chase view shows more of the dunes. The articulated wheel rigs drive the local contact shadows, ruts and sand spray. Airborne wheels stop leaving tracks until they touch down again. Cosmetic settings leave the multiplayer rules unchanged.

## Battle Royale

![Nitrous on the Battle Royale grid](Dust-Riot-Nitro.jpg)

Press Enter or controller Start for Battle Royale. Each driver has one life. Every kilometre the leader clears eliminates last place. Standard racing remains available in the garage and friend rooms.

Hold Shift or the bottom face button while accelerating for nitrous. A clean landing can replenish up to 12% of your tank. Burning drums on the shoulders mark the route and do no damage.

Open **Suspension** with U or D-pad up. Each buggy unlocks Sport at 3 km and Long travel at 12 km, counted on a finish or elimination. Test any kit in the garage before unlocking it. Friend rooms use stock shocks for everyone.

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

To create the self-contained desktop file, run `python3 portable.py`. This bundles the current build and assets into `Dust-Riot-Overdrive.html`.
