// Este robô mantém o site vivo na cache para funcionar offline
const CACHE_NAME = 'tasker-v1';

self.addEventListener('install', (event) => {
  console.log('Service Worker: Instalado');
});

// Ouve eventos de notificação mesmo com a aba fechada
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'Tarefa!', body: 'Tens algo para fazer!' };
  
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: 'https://cdn-icons-png.flaticon.com/512/2098/2098402.png',
      badge: 'https://cdn-icons-png.flaticon.com/512/2098/2098402.png'
    })
  );
});