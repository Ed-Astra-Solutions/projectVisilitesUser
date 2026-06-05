'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "3fdfe7f45b526fb3b1e6d6b52d2163b4",
"version.json": "b41972cfd8d9090bdb4bcbda2d6f8726",
"index.html": "5d1f832e6949c867675f7ce972f36b4c",
"/": "5d1f832e6949c867675f7ce972f36b4c",
"CNAME": "f0326cfac756fec05614acf9fd941276",
"main.dart.js": "2d153cf3cd2afeef998e69db5fe237d3",
"404.html": "5d1f832e6949c867675f7ce972f36b4c",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"README.md": "e07a9eb68aea9fd13cd31746bb3c06fc",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"manifest.json": "b9d9d9288353732be452c51cc53ebb10",
"assets/NOTICES": "0971289a11bc887316db89a213906c88",
"assets/FontManifest.json": "1a271d1659247e88b35f61c501b97786",
"assets/AssetManifest.bin.json": "4e4084e32e9f2281fb6d371dc81a0563",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "b93248a553f9e8bc17f1065929d5934b",
"assets/packages/lucide_icons/assets/lucide.ttf": "f9ba0b4172a0beabfecd5857b55dfe72",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/AssetManifest.bin": "2f16c599046fbef348906c7370805014",
"assets/fonts/MaterialIcons-Regular.otf": "e7069dfd19b331be16bed984668fe080",
"assets/assets/images/Wishlist.png": "d9092d8dfb18a8f069a0bd42684aa796",
"assets/assets/images/dance.png": "6ef7db6ca62c67aa0571c5bd9cbdd026",
"assets/assets/images/tick.png": "542750448f3e144f48aedcfd519c1d3a",
"assets/assets/images/search_s.png": "bbe8b65704c8b9f1f8aa1014d7f99d01",
"assets/assets/images/offer.png": "ccfd844adf51b6489067ad1b84cf6d2b",
"assets/assets/images/anime.mp4": "9b595ff901cf1012456b127bd1708bd5",
"assets/assets/images/doorstep.png": "5a2b670e3d3bc1625688a851c8702196",
"assets/assets/images/hemming.png": "c958c624c9e37708578c6547f5484022",
"assets/assets/images/offers_b.png": "ca047ae383430e1bc86be31852fe2289",
"assets/assets/images/verified.png": "31ca9f325dc5df392db6d9019f641e2a",
"assets/assets/images/Home.png": "235aa616a47f1930f2ecc33b8c2cf1b7",
"assets/assets/images/orders_un.png": "49f60f8cdc70dbd1619ec0831536ed90",
"assets/assets/images/profile_s.png": "b9319c80ed73b0be5944544929a82268",
"assets/assets/images/home_s.png": "2aa61c1501c8522e9246f14cf96c8b11",
"assets/assets/images/van.jpg": "775e9aa4881c099584b96b8771896161",
"assets/assets/images/orders_s.png": "56d436c80b2943bcb72ba0cb48035a43",
"assets/assets/images/search_un.png": "f4ecbc164c52b6bc927924e2ff338d82",
"assets/assets/images/home_un.png": "4e4113fb8ba0b4f826e92e9cc8a74e39",
"assets/assets/images/Home_unselected.png": "04d225c51bb22465cc1e33a27078a7a2",
"assets/assets/images/sort.png": "11f3bdecd722d7add4e7c3afc150a391",
"assets/assets/images/tailoring_logo.png": "952a4428b7d8d6f0ce3d5c32f985855f",
"assets/assets/images/Share.png": "5997e6f8840d4b8fb406f617c0095246",
"assets/assets/images/profile_un.png": "db410a7cca622cd7544be7faf373634c",
"assets/assets/images/location.png": "312512923b80b271c58c78dc0d7d9612",
"assets/assets/images/delivery_un.png": "06ad57497ea0357fbbb32dd1d03e77bd",
"assets/assets/images/alteration.png": "ceb2536b8de6a9f140cca7c8f0866c9f",
"assets/assets/images/thread.jpg": "254290c046a857279875ebf063478d31",
"assets/assets/images/dropin.jpg": "565305877cd8c732c494fb239f0f612b",
"assets/assets/images/Home_selected.png": "47685645e97685345e9a45b482f0ef7b",
"assets/assets/images/explore.png": "edda0047694c9760f3e4c8de7671f426",
"assets/assets/images/dress.jpg": "ebd87bb8ff399de6d4a3b168d116c1f3",
"assets/assets/images/notification.png": "b10b5362a7ec3191be7f41a570a445e2",
"assets/assets/images/delivery_s.png": "2207c369612e47796a5f562a5085fa18",
"assets/assets/images/reads.jpg": "fdebb624076dc936c6c446cd94f689b5",
"assets/assets/images/reload.png": "701c5191f09873a5f6f45e79086a39e7",
"assets/assets/images/stitching.png": "5f753ed77cecee692fcd71b723d849b6",
"assets/assets/images/overlocking.png": "4345d25a11ebb292accc5f6412177677",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
