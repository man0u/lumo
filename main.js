import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
fetch("/api/courses")
  .then((r) => r.json())
  .then((courses) => createApp(App, { courses }).mount("#app"))
  .catch(
    () =>
      (document.querySelector("#app").textContent =
        "Could not load lessons. Reconnect and refresh."),
  );
if ("serviceWorker" in navigator)
  navigator.serviceWorker.ready
    .then(() => {
      if (navigator.onLine && !navigator.serviceWorker.controller)
        return caches
          .open("lumo-courses")
          .then((cache) => cache.add("/api/courses"));
    })
    .catch(() => {});
