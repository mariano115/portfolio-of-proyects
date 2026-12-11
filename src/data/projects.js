// `live` stays null until the project has a public URL; the "En vivo" link is
// only rendered when it is set.
export const projects = [
  {
    name: 'Porthos',
    description: 'Tienda de camisas con catálogo filtrable y carrito persistente. Sin backend.',
    stack: 'React · React Router · AWS Amplify',
    repo: 'https://github.com/mariano115/e-commerce',
    live: null,
  },
  {
    name: 'CostoAutoAR',
    description: 'Control de costos de un auto con base SQLite en el dispositivo. Web y móvil.',
    stack: 'Expo · React Native · SQLite',
    repo: 'https://github.com/mariano115/CostoAutoAR',
    live: null,
  },
  {
    name: 'Taskly',
    description: 'Gestor de tareas multiplataforma con versión web.',
    stack: 'Expo · React Native',
    repo: 'https://github.com/mariano115/Taskly',
    live: null,
  },
  {
    name: 'Rick and Morty',
    description: 'App de práctica con búsqueda y detalle de personajes sobre una API pública.',
    stack: 'Expo Router · Axios',
    repo: 'https://github.com/mariano115/rick-and-morty',
    live: null,
    minor: true,
  },
  {
    name: 'OnlineGallery',
    description: 'Galería de imágenes con backend propio.',
    stack: 'Spring Boot · Java',
    repo: 'https://github.com/mariano115/OnlineGallery',
    live: null,
    minor: true,
  },
];
