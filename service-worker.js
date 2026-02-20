self.addEventListener("install", e=>{
 e.waitUntil(
   caches.open("german-a1").then(cache=>{
     return cache.addAll([
       "/",
       "/index.html",
       "/css/style.css",
       "/js/main.js"
     ]);
   })
 );
});