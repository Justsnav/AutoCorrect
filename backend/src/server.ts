import { createApp } from "./app.js";
import { env } from "./config/env.js";

createApp().listen(env.port, () => {
  console.log(`AutoCure API listening at http://localhost:${env.port}`);
});

