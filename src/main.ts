import { createApp } from './app.composition.ts';

const port = Number(process.env.PORT ?? 3000);

const server = createApp().listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});

server.on('error', (error) => {
  console.error('Error starting server:', error.message);
  process.exitCode = 1;
});
