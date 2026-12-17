# Chat widget build

The Svelte 5 custom element source is compiled directly into the MVC app's
`wwwroot/js` directory:

```sh
npm install
npm run check
npm run build
```

The generated `zdd-chat.js` is the browser artifact consumed by Razor views.