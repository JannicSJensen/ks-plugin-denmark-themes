# Denmark Themes

A Kiosk Satellite screensaver plugin with six selectable themes: **Christmas,
New Year, Winter in Denmark, Spring in Denmark, Summer in Denmark, and Autumn in
Denmark**. Each theme rotates through **25 distinct artworks**, for **150 offline
scenes** in total.
Locations and subjects are chosen to reflect each theme, not to repeat the same
places in every season. Christmas keeps its snow, Santa and calendar candle;
New Year adds animated fireworks, winter adds slow drifting snow, spring adds
falling petals, summer adds glowing sparkles, and autumn adds falling leaves.
Everything is bundled and works offline.
The Danish weekday and date can be centered at the top, and scene locations can
optionally be shown at the bottom. No countdown or music.

## Screenshots

| **Christmas** | **New Year** |
| --- | --- |
| <img src="docs/screenshots/christmas.png" alt="Christmas theme with falling snow and the calendar candle" width="640"> | <img src="docs/screenshots/new-year.png" alt="New Year theme with fireworks over Nyhavn" width="640"> |
| **Spring in Denmark** | **Summer in Denmark** |
| <img src="docs/screenshots/spring.png" alt="Spring theme with falling petals in a Danish garden" width="640"> | <img src="docs/screenshots/summer.png" alt="Summer theme with glowing sparkles at Grenen, Skagen" width="640"> |
| **Autumn in Denmark** | **Winter in Denmark** |
| <img src="docs/screenshots/autumn.png" alt="Autumn theme with falling leaves in a Danish village" width="640"> | <img src="docs/screenshots/winter.png" alt="Winter theme with drifting snow over skaters on Copenhagen's lakes" width="640"> |

## Artwork collections

These galleries show all 25 bundled artworks for each theme, without the animated
effects or date overlay.

<details>
<summary>Christmas: markets, snowy towns and festive landmarks (25 artworks)</summary>

![All 25 Christmas artworks](docs/artwork/christmas.png)

</details>

<details>
<summary>New Year: fireworks, waterfront celebrations and kransekage (25 artworks)</summary>

![All 25 New Year artworks](docs/artwork/new-year.png)

</details>

<details>
<summary>Winter: frozen water, snowy towns, winter bathing and Fastelavn (25 artworks)</summary>

![All 25 Winter in Denmark artworks](docs/artwork/winter.png)

</details>

<details>
<summary>Spring: blossoms, gardens, fresh forests and lambs (25 artworks)</summary>

![All 25 Spring in Denmark artworks](docs/artwork/spring.png)

</details>

<details>
<summary>Summer: beaches, harbors, green hills and picnics (25 artworks)</summary>

![All 25 Summer in Denmark artworks](docs/artwork/summer.png)

</details>

<details>
<summary>Autumn: golden foliage, misty lakes and harvests (25 artworks)</summary>

![All 25 Autumn in Denmark artworks](docs/artwork/autumn.png)

</details>

## Installation

[![Install in Kiosk Satellite](https://kiosksatellite.com/img/badges/plugin-add.svg)](https://kiosksatellite.com/redirect/plugin/?repository=JannicSJensen/ks-plugin-denmark-themes)

1. In Kiosk Satellite, open **Settings > Plugin Manager** and turn on **Enable Plugins**.
2. Choose **Add plugin**, paste `https://github.com/JannicSJensen/ks-plugin-denmark-themes`, and choose **Preview**.
3. Review the plugin, choose **Trust and install**, and enable **Denmark Themes**.
4. Open **Screensaver > Screensaver mode** and choose **Denmark Themes**.
   It can also be selected in a screensaver schedule.

Requires Kiosk Satellite **2026.11.14** or newer and Android **7.0** or newer.
Kiosk Satellite still handles idle timeout, brightness, dismissal, and stock widgets.
Disable those widgets in Kiosk Satellite if you want only the images.

This is a separate plugin from [Denmark Christmas](https://github.com/JannicSJensen/ks-plugin-denmark-christmas),
with its own plugin ID and settings. Existing installations are not updated or
migrated automatically.

## Denmark locations

The Christmas collection retains the original scenes and adds Ebeltoft and
Dragor. Each other collection has its own selection of Danish landmarks,
landscapes and seasonal activities. These are artistic interpretations, not
documentary photos.

| Area | Locations |
| --- | --- |
| Original scenes | Nyhavn, Grenen at Skagen, Hammershus on Bornholm |
| Copenhagen | Tivoli Gardens, Rosenborg Castle, Amalienborg, Christiansborg |
| Historic landmarks | Kronborg, Frederiksborg, Fredensborg, Roskilde Cathedral |
| Towns | Den Gamle By in Aarhus, Ribe, Odense old town, Aalborg old town |
| Funen and islands | Egeskov Castle, Sonderho on Fano, Svendborg waterfront, Aeroskobing |
| Coast | Mons Klint, Stevns Klint, Rubjerg Knude Lighthouse, Lokken beach |
| New Christmas scenes | Ebeltoft Christmas market, Dragor fishing village |

| Theme | Examples from its 25 artworks |
| --- | --- |
| New Year | City Hall Square, Amalienborg, Aarhus and Aalborg waterfronts, Koldinghus, Copenhagen rooftop celebrations, a Danish kransekage table |
| Winter | Skating on Copenhagen's lakes, deer in Dyrehaven, Kastrup Sea Bath, the frozen Wadden Sea, Ærøskøbing, Højerup Church, Fastelavn |
| Spring | Copenhagen cherry blossoms, Botanical Gardens, Jelling, Funen apple blossoms, Mols Bjerge lambs, Marselisborg anemones |
| Summer | Grenen, Dueodde beach, Lokken beach huts, Aeroskobing, Dragor, summer wheat fields and a fjord picnic |
| Autumn | Dyrehaven deer, Silkeborg mist, Fano dunes, golden beech woods, orchard harvests and coastal storms |

## Settings

| Setting | Default | Behavior |
| --- | --- | --- |
| Denmark theme | Christmas | Christmas, New Year, Winter in Denmark, Spring in Denmark, Summer in Denmark, or Autumn in Denmark. |
| Show day and date | On | Danish weekday and full date centered at the top, using the kiosk's local date and time. |
| Show scene location | Off | Show the current scene's location centered at the bottom. |
| Time per scene | 30 seconds | Rotate through the selected theme's 25 artworks every 5-600 seconds. |
| Scene sizing | Fill | Fill covers the screen and slowly pans across cropped scenery; Fit shows the whole scene on black. |
| Snowfall (Christmas) | Steady | Off, Light, Steady, or Blizzard. Blizzard adds faster snow and stronger wind. |
| Santa flies past (Christmas) | On | A red sleigh and three animated reindeer cross the sky. The first flight begins after five seconds. |
| Santa flyby interval (Christmas) | 120 seconds | 30-1800 seconds between flight starts. Each flight lasts 12 seconds. |
| Danish calendar candle (Christmas) | On | A numbered pixel candle in the lower-right corner, burning down toward Christmas Eve. |

Settings apply immediately. Scene rotation and animation pause while the document
is hidden; Santa's timer resumes without skipping ahead. The effects use a small
pixel canvas and draw at up to 30 frames per second.
The date updates automatically at midnight and refreshes when the screensaver
becomes visible again. Configure both display options in
**Plugin Manager > Denmark Themes**.
Christmas-only controls appear when the Christmas theme is selected; the other
themes use their own animated effects instead.

## Danish calendar candle

The candle uses the **kiosk's local date and time**. From **1-24 December** it shows
numbers 1-24 and melts smoothly through each day, reaching the next number at
midnight. On Christmas Eve only the last number and a small stub remain.
From **25-31 December**, the stub is extinguished with a little animated smoke.
Outside December it resets to a full, unnumbered candle with a flickering flame.
Its height is calculated from the date, so updates, restarts, and missed days
do not reset the burn progress. No sensor, saved state, or network is needed.

Inspired by [Danish Christmas Calendar Candle](https://github.com/ronnikn/danish-christmas-calendar-candle);
this plugin uses its own pixel-art candle and animation, not the reference's code
or photorealistic artwork. The advent wreath and dashboard card are not included.

## Privacy

The plugin makes no network requests and sends no data anywhere. It only declares
the `screensaver` capability. Artwork is included in the verified plugin package.
Kiosk Satellite contacts GitHub to install and update the plugin.

## Artwork credits and licenses

Artwork was created with AI assistance for this plugin. The original 23 Christmas
scenes and the initial seasonal images retain their 480-pixel-wide, 64-color artwork.
The 122 collection artworks were cropped into individual 320x180 images and quantized
to 32-color pixel-art palettes to keep the installable package below 4 MiB.
The first three scenes are adaptations based on the openly licensed photographs
below and retain their respective ShareAlike licenses. The other 22
Christmas scenes and all 125 seasonal theme images are original AI-assisted artwork
by JannicSJensen, licensed under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
Attribution is also bundled at `assets/denmark/photos/credits.json`.
The original pixel-art plugin icon is by JannicSJensen and licensed under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).

| Photo / original source | Photographer | License |
| --- | --- | --- |
| [2018 - Nyhavn on sunset](https://commons.wikimedia.org/wiki/File:2018_-_Nyhavn_on_sunset.jpg) | Moahim | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Grenen, Skagen, Dinamarca, 2019-09-09, DD 01](https://commons.wikimedia.org/wiki/File:Grenen,_Skagen,_Dinamarca,_2019-09-09,_DD_01.jpg) | Diego Delso | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Hammershus 01](https://commons.wikimedia.org/wiki/File:Hammershus_01.jpg) | aconcagua | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |

## Development and releases

Based on [Denmark Christmas](https://github.com/JannicSJensen/ks-plugin-denmark-christmas)
at commit `9019f18`, built with the
[Kiosk Satellite plugin starter and SDK](https://github.com/jxlarrea/kiosk-satellite-plugins).
The Christmas Village screensaver inspired the holiday theme; none of its code
or artwork is used. Santa, the reindeer, and snow are drawn by this plugin.

With Python 3, Node.js 18+, JDK 17+, and an Android SDK configured, check out
the upstream SDK at the revision used by the release workflow:

```sh
git clone https://github.com/jxlarrea/kiosk-satellite-plugins.git ../kiosk-satellite-plugins
git -C ../kiosk-satellite-plugins checkout f10c0c7d1af88d8e695ed8fe5bbf03e15e03a008
export KIOSK_PLUGIN_SDK="$(cd ../kiosk-satellite-plugins && pwd)"
python3 tools/test.py
python3 tools/build.py
```

The SDK is a compile-time dependency and is not included in the plugin package.
The build produces `dist/denmark-themes-1.4.0.zip`, its SHA-256 checksum,
and `dist/kiosk-satellite-plugin.json`. The package must stay below 4 MiB,
including the artwork.

To change Christmas scenes, replace PNGs under `assets/denmark/photos/` and update
`DENMARK_SCENES` in `assets/denmark/scenes.js`. To change another collection,
replace PNGs under `assets/denmark/themes/` and update its array in
`DENMARK_THEME_SCENES`. Keep 25 artworks per theme and stay below the package
size limit. Record artwork credits in this README and
`assets/denmark/photos/credits.json`. Only use artwork you have permission to distribute.

For a browser preview, serve `assets/denmark/` with a local web server and open
`index.html`. The default preview includes snow and Santa.

For a release, update the manifest version and changelog, commit and push,
then publish the matching GitHub release tag, such as `v1.4.0`.
The **Release** GitHub Actions workflow tests and builds the plugin, then attaches
the ZIP, checksum, and manifest. Installable release assets must be built by Actions.

## Code license

[Apache-2.0](LICENSE), including the build tools.
Artwork is licensed separately as credited above.
