const CACHE = "pimD-v104";
const FILES = ["./", "index.html","qg.html", "mp4mux.js", "month.js","garage.js","start.js","tips.js","steps.js","coach.js","live.js", "home4.js", "questions.js", "lab.js", "rb3.js", "light.js", "city.js", "schools.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "katex/katex.min.js", "katex/katex.min.css",
  "katex/fonts/KaTeX_AMS-Regular.woff2", "katex/fonts/KaTeX_Caligraphic-Bold.woff2", "katex/fonts/KaTeX_Caligraphic-Regular.woff2", "katex/fonts/KaTeX_Fraktur-Bold.woff2", "katex/fonts/KaTeX_Fraktur-Regular.woff2", "katex/fonts/KaTeX_Main-Bold.woff2", "katex/fonts/KaTeX_Main-BoldItalic.woff2", "katex/fonts/KaTeX_Main-Italic.woff2", "katex/fonts/KaTeX_Main-Regular.woff2", "katex/fonts/KaTeX_Math-BoldItalic.woff2", "katex/fonts/KaTeX_Math-Italic.woff2", "katex/fonts/KaTeX_SansSerif-Bold.woff2", "katex/fonts/KaTeX_SansSerif-Italic.woff2", "katex/fonts/KaTeX_SansSerif-Regular.woff2", "katex/fonts/KaTeX_Script-Regular.woff2", "katex/fonts/KaTeX_Size1-Regular.woff2", "katex/fonts/KaTeX_Size2-Regular.woff2", "katex/fonts/KaTeX_Size3-Regular.woff2", "katex/fonts/KaTeX_Size4-Regular.woff2", "katex/fonts/KaTeX_Typewriter-Regular.woff2"];

// Εικόνες και 3D μοντέλα: δική τους αποθήκη που μένει στις ενημερώσεις (κατεβαίνουν μόνο όσες λείπουν)
const IMG = "pimimg-b";
const IMGS = [...["spitha","ohm","lampi","tik","kyma","prisma"].map(k=>"robots/"+k+".webp"),"w4/village.webp","w4/city.webp","w4/space.webp","w4/light.webp","w4/moon.webp","w4/mars.webp","w4/jup.webp","w4/sat.webp","w4/bh.webp","city/ext/jupiter.glb","city/ext/pluto.glb","city/ext/moonp.glb","city/ext/venus.glb","city/ext/mercury.glb","city/ext/saturnp.glb","city/ext/asteroids.glb","city/ext/mars2.glb","city/ext/curiosity.glb","city/ext/lander.glb","city/ext/marsp.glb","city/ext/earth.glb","city/ext/rovera.glb","city/ext/roverb.glb","city/ext/radar.glb","city/ext/antenna.glb","city/ext/rock.glb","city/ext/rover1.glb","city/ext/rover2.glb","city/ext/sat1.glb","city/ext/sat2.glb","city/ext/sat3.glb","city/ext/sat4.glb","city/ext/sat5.glb","city/ext/hubble.glb","city/ext/iss.glb","city/ext/shuttle.glb","city/ext/rocketship.glb","city/ext/ship2.glb","city/ext/astro.glb","city/ext/pl1.glb","city/ext/pl2.glb","city/ext/pl3.glb","city/ext/dome.glb","city/ext/solarp.glb","city/ext/saturn.glb","city/ext/enemy.glb","city/ext/flying.glb","city/ext/large.glb","city/ext/polyA.glb","city/ext/polymind.glb","city/ext/doodle.glb","city/ext/rover.glb","city/ext/computer.glb","city/ext/hoverboard.glb","city/ext/telescope.glb","city/ext/solar.glb","city/ext/comet.glb","city/ext/blackhole.glb","city/map/f/cardo-greek-400-italic.woff2","city/map/f/cardo-greek-700-normal.woff2","city/map/f/cardo-latin-400-italic.woff2","city/map/f/cardo-latin-700-normal.woff2","city/map/parch.jpg","city/map/compass.png","city/map/lake.png","city/map/house.png","city/map/houseChimney.png","city/map/houseTall.png","city/map/treePine.png","city/map/treePines.png","city/map/castleWide.png","city/map/well.png","city/map/tent.png","city/skate/bench.glb","city/skate/benches.glb","city/skate/bowl-corner-outer-low.glb","city/skate/bowl-platform.glb","city/skate/bowl-side-low.glb","city/skate/character-skate-boy.glb","city/skate/character-skate-girl.glb","city/skate/fence.glb","city/skate/floor-concrete.glb","city/skate/half-pipe-low.glb","city/skate/half-pipe.glb","city/skate/obstacle-box-grind.glb","city/skate/obstacle-box.glb","city/skate/obstacle-corner.glb","city/skate/obstacle-middle.glb","city/skate/pallet.glb","city/skate/plank.glb","city/skate/rail-high.glb","city/skate/rail-low.glb","city/skate/ramp-rail.glb","city/skate/ramp.glb","city/skate/skateboard.glb","city/skate/steps-rail.glb","city/skate/steps.glb","city/skate/structure-wood-platform.glb","city/skate/Textures/colormap.png","robots/enemy.glb","snd/uopen.ogg","snd/uclose.ogg","snd/uerr.ogg","snd/uok.ogg","snd/usel.ogg","snd/utog.ogg","ui/c_grey.png","ui/c_blue.png","ui/c_yellow.png","ui/c_green.png","ui/c_round.png","ui/sp_small.png","ui/sp_large.png","ui/sp_notch.png","snd/sw.ogg","space/astronautA.glb","space/astronautB.glb","snd/hum.ogg","snd/blip.ogg","snd/launch.ogg","snd/boom.ogg","snd/door.ogg","snd/field.ogg","snd/lit.ogg","snd/tap.ogg","snd/stage.ogg","city/rb/grass-river.glb","city/rb/grass-river-bridge.glb","city/rb/Textures/colormap.png","city/rb/grass.glb","city/rb/pavement-road-crossing.glb","city/rb/pavement-road-roundabout-assembled.glb","city/rb/pavement-road.glb","station/Textures/colormap.png","station/chair.glb","station/computer-system.glb","station/computer-wide.glb","station/container-tall.glb","station/container-wide.glb","station/display-wall-wide.glb","station/display-wall.glb","station/door-double.glb","station/floor-panel.glb","station/floor.glb","station/pipe.glb","station/planet3.png","station/planet6.png","station/rail.glb","station/skip.glb","station/stairs.glb","station/structure-barrier.glb","station/table-display-planet.glb","station/table-large.glb","station/wall-corner.glb","station/wall-door.glb","station/wall-pillar.glb","station/wall-window.glb","station/wall.glb","space/rocket_baseA.glb","space/rocket_finsA.glb","space/rocket_fuelA.glb","space/rocket_sidesA.glb","space/rocket_topA.glb","city/com/Textures/colormap.png","city/com/building-a.glb","city/com/building-b.glb","city/com/building-c.glb","city/com/building-d.glb","city/com/building-e.glb","city/com/building-f.glb","city/com/building-g.glb","city/com/building-h.glb","city/com/building-i.glb","city/com/building-j.glb","city/com/building-k.glb","city/com/building-l.glb","city/com/building-m.glb","city/com/building-n.glb","city/com/building-skyscraper-a.glb","city/com/building-skyscraper-b.glb","city/com/building-skyscraper-c.glb","city/com/building-skyscraper-d.glb","city/com/building-skyscraper-e.glb","city/ind/Textures/colormap.png","city/ind/building-a.glb","city/ind/building-b.glb","city/ind/building-c.glb","city/ind/building-d.glb","city/ind/building-e.glb","city/ind/building-f.glb","city/ind/building-g.glb","city/ind/building-h.glb","city/ind/building-i.glb","city/ind/building-j.glb","city/ind/building-k.glb","city/ind/building-l.glb","city/ind/building-m.glb","city/ind/building-n.glb","city/ind/building-o.glb","city/ind/building-p.glb","city/ind/building-q.glb","city/ind/building-r.glb","city/ind/building-s.glb","city/ind/building-t.glb","city/ind/chimney-large.glb","city/ind/chimney-medium.glb","city/ind/detail-tank-large.glb","city/ind/shipping-container-a.glb","city/ind/shipping-container-b.glb","city/ind/shipping-container-c.glb","city/ind/solar-panel-landscape-group.glb","city/ind/solar-panel-portrait-group.glb","city/ind/water-tower.glb","city/ind/windmill.glb","city/road/Textures/colormap.png","city/road/electricity-pole.glb","city/road/light-curved.glb","city/road/light-square.glb","city/road/road-bend.glb","city/road/road-crossing.glb","city/road/road-crossroad.glb","city/road/road-end.glb","city/road/road-intersection.glb","city/road/road-split.glb","city/road/road-straight.glb","city/road/tile-low.glb","city/sub/Textures/colormap.png","city/sub/building-type-a.glb","city/sub/building-type-b.glb","city/sub/building-type-c.glb","city/sub/building-type-d.glb","city/sub/building-type-e.glb","city/sub/building-type-f.glb","city/sub/building-type-g.glb","city/sub/building-type-h.glb","city/sub/building-type-i.glb","city/sub/building-type-j.glb","city/sub/building-type-k.glb","city/sub/building-type-l.glb","city/sub/building-type-m.glb","city/sub/building-type-n.glb","city/sub/building-type-o.glb","city/sub/building-type-p.glb","city/sub/building-type-q.glb","city/sub/building-type-r.glb","city/sub/building-type-s.glb","city/sub/building-type-t.glb","city/sub/building-type-u.glb","city/sub/driveway-short.glb","city/sub/fence-1x3.glb","city/sub/fence-low.glb","city/sub/fence.glb","city/sub/path-stones-short.glb","city/sub/planter.glb","city/sub/tree-large.glb","city/sub/tree-small.glb","cars/co/huygens.webp","cars/co/descartes.webp","cars/co/boltzmann.webp","cars/co/carnot.webp","cars/co/coulomb.webp","cars/co/ai.webp","cars/co/archimedes.webp","cars/co/galileo.webp","cars/co/newton.webp","robots/volt.glb"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(() => caches.open(IMG)).then(c => Promise.all(IMGS.map(f => c.match(f).then(m => m || c.add(f)).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("pimD-v") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first: οι αλλαγές φτάνουν αμέσως όταν υπάρχει σύνδεση, αλλιώς δουλεύει από την cache (offline).
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r)
      .then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
        return res;
      })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match("index.html")))
  );
});

// Ειδοποιήσεις push
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data.json(); } catch (_) { d = { title: "Physics in Motion", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Physics in Motion", {
    body: d.body || "", icon: "icon-192.png", badge: "badge-96.png", tag: d.tag || "pim",
    data: { url: d.url || "./" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./";
  const go = (url.split("#")[1] || "");
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) {
      if (c.url.startsWith(self.registration.scope)) { return c.focus().then(() => { try { c.postMessage({ go }); } catch (_) {} }); }
    }
    return self.clients.openWindow(url);
  }));
});
