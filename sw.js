self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);
if(r.method!="GET"||!(u.origin==location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
e.respondWith(caches.open("quran").then(function(c){return fetch(r).then(function(n){c.put(r,n.clone());return n}).catch(function(){return c.match(r)})}))});
