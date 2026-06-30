/*==========================================================
    TIME RETURN
------------------------------------------------------------
    Service Worker
==========================================================*/

const CACHE_NAME = "time-return-v1";

const FILES = [

    "./",

    "./index.html",

    "./manifest.json",

    "./assets/css/style.css",

    "./assets/js/script.js",

    "./assets/fonts/digital-7.ttf",

    "./assets/icons/favicon.png",

    "./assets/icons/icon-192.png",

    "./assets/icons/icon-512.png"

];


/*==========================================================
    INSTALAÇÃO
==========================================================*/

self.addEventListener("install",(event)=>{

    event.waitUntil(

        caches.open(CACHE_NAME)

        .then(cache=>{

            return cache.addAll(FILES);

        })

    );

});


/*==========================================================
    ATIVAÇÃO
==========================================================*/

self.addEventListener("activate",(event)=>{

    event.waitUntil(

        caches.keys()

        .then(keys=>{

            return Promise.all(

                keys

                .filter(key=>key!==CACHE_NAME)

                .map(key=>caches.delete(key))

            );

        })

    );

});


/*==========================================================
    FETCH
==========================================================*/

self.addEventListener("fetch",(event)=>{

    event.respondWith(

        caches.match(event.request)

        .then(response=>{

            return response || fetch(event.request);

        })

    );

});