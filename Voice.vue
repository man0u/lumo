<script setup>
import { ref, onUnmounted } from "vue";
import { Mic, Volume2 } from "lucide-vue-next";
const props = defineProps(["lang", "word"]);
const url = ref(""),
  active = ref(false),
  error = ref("");
let recorder,
  closed = false;
function speak(rate) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(props.word);
    u.lang = props.lang;
    u.rate = rate;
    u.onerror = (e) => {
      if (!closed && !["interrupted", "canceled"].includes(e.error))
        error.value = "Speech unavailable. Check your device voices.";
    };
    speechSynthesis.speak(u);
  } catch {
    error.value = "Speech unavailable here.";
  }
}
function stop() {
  if (recorder?.state === "recording") recorder.stop();
  recorder?.stream.getTracks().forEach((t) => t.stop());
  active.value = false;
}
async function record() {
  if (active.value) return stop();
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (closed || active.value)
      return stream.getTracks().forEach((t) => t.stop());
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => {
      if (!closed) {
        URL.revokeObjectURL(url.value);
        url.value = URL.createObjectURL(e.data);
      }
    };
    recorder.start();
    active.value = true;
    const current = recorder;
    setTimeout(() => {
      if (current === recorder) stop();
    }, 15000);
  } catch {
    stream?.getTracks().forEach((t) => t.stop());
    error.value = "Recording needs microphone access and a supported browser.";
  }
}
onUnmounted(() => {
  closed = true;
  stop();
  window.speechSynthesis?.cancel();
  URL.revokeObjectURL(url.value);
});
</script>
<template>
  <div>
    <div class="row center">
      <button @click="speak(0.9)"><Volume2 />Listen</button
      ><button @click="speak(0.6)">Slow</button
      ><button @click="record"><Mic />{{ active ? "Stop" : "Record" }}</button>
    </div>
    <audio v-if="url" controls :src="url" />
    <p v-if="error">{{ error }}</p>
  </div>
</template>
