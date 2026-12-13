<script setup>
import { ref, computed, reactive, watch } from "vue";
import {
  BookOpen,
  Dumbbell,
  Trophy,
  ChartNoAxesColumn,
  ChevronDown,
  Check,
  Lock,
  Play,
  X,
  Hand,
  MessagesSquare,
  Coffee,
  Map,
  Star,
  Flame,
  Zap,
  Target,
  ArrowRight,
  Pencil,
  Headphones,
  Heart,
  Code,
  RefreshCw,
} from "lucide-vue-next";
import Scene from "./Scene.vue";
import Voice from "./Voice.vue";
const { courses } = defineProps(["courses"]);
const nav = {
  Learn: BookOpen,
  Practice: Dumbbell,
  Quests: Trophy,
  Progress: ChartNoAxesColumn,
};
const page = ref("Learn"),
  menu = ref(false),
  edit = ref(false);
const s = reactive(
  JSON.parse(localStorage.lumo || "null") || {
    id: 0,
    done: {},
    miss: [],
    days: {},
    goal: 30,
  },
);
watch(s, () => (localStorage.lumo = JSON.stringify(s)));
const course = computed(() => courses[s.id]);
function key(i) {
  return s.id + "-" + i;
}
const count = (id) =>
  courses[id].lessons.filter((_, i) => s.done[id + "-" + i]).length;
const done = computed(() => count(s.id));
const now = ref(new Date());
setInterval(() => (now.value = new Date()), 30000);
function date(n = 0) {
  let d = new Date(now.value);
  d.setDate(d.getDate() - n);
  return d.toDateString();
}
const today = computed(
  () => s.days[date()] || { xp: 0, lessons: 0, perfect: 0 },
);
const total = computed(() =>
  Object.values(s.days).reduce((a, d) => a + d.xp, 0),
);
const streak = computed(() => {
  let i = s.days[date()] ? 0 : 1,
    n = 0;
  while (s.days[date(i++)]) n++;
  return n;
});
const quests = computed(() => [
  ["Earn 30 XP", today.value.xp, 30, Zap],
  ["Finish 2 lessons", today.value.lessons, 2, BookOpen],
  ["Get a perfect score", today.value.perfect, 1, Star],
]);
const quiz = ref(null),
  selected = ref(null),
  checked = ref(false);
function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const mistakes = computed(() =>
  s.miss.filter((id) => id.startsWith(s.id + "-")),
);
function start(i, review = false) {
  const questions = course.value.lessons.flatMap((l, n) =>
    l.items.map(([word, answer], j) => ({
      word,
      answer,
      id: key(n) + "-" + j,
      options: shuffle(l.items.map((a) => a[1])),
      n,
    })),
  );
  const list = review
    ? questions.filter((q) => mistakes.value.includes(q.id))
    : i === -1
      ? shuffle(questions.filter((q) => q.n <= done.value)).slice(0, 6)
      : questions.filter((q) => q.n === i);
  quiz.value = {
    list: shuffle(list),
    i,
    pos: 0,
    score: 0,
    title:
      i >= 0
        ? course.value.lessons[i].title
        : review
          ? "Mistake review"
          : "Mixed practice",
  };
  selected.value = null;
  checked.value = false;
  window.scrollTo(0, 0);
}
const current = computed(() => quiz.value?.list[quiz.value.pos]);
function advance() {
  let q = quiz.value,
    item = current.value;
  if (!checked.value) {
    checked.value = true;
    s.miss = s.miss.filter((id) => id !== item.id);
    if (selected.value === item.answer) q.score++;
    else s.miss.push(item.id);
    return;
  }
  checked.value = false;
  selected.value = null;
  if (++q.pos === q.list.length) {
    const d = (s.days[date()] ??= { xp: 0, lessons: 0, perfect: 0 });
    q.pass = q.score >= Math.ceil(q.list.length * 0.75);
    q.xp = q.pass ? 10 : q.score;
    if (q.score === q.list.length) d.perfect++;
    if (q.i >= 0 && q.pass) {
      s.done[key(q.i)] = true;
      d.lessons++;
    }
    d.xp += q.xp;
    if (!d.xp) delete s.days[date()];
  }
}
const flags = ["🇫🇷", "🇺🇸", "🐘", "🐹", "🦀", "💧"];
</script>
<template>
  <div @click="menu = false">
    <header>
      <div class="wrap row">
        <button class="logo" @click="page = 'Learn'">
          <img src="/star.svg" />lumo
        </button>
        <nav class="row">
          <button
            v-for="(ic, n) in nav"
            :class="{ active: page === n }"
            @click="page = n"
          >
            <component :is="ic" />{{ n }}
          </button>
        </nav>
        <button class="stats" title="Day streak" @click="page = 'Progress'">
          <Flame fill="#ff8734" color="#fb7022" />{{ streak }}
        </button>
        <button class="stats" @click="page = 'Progress'">
          <Zap fill="#ffcb2e" color="#ffb400" />{{ total }} XP
        </button>
        <button class="avatar" aria-label="Profile" @click="page = 'Progress'">
          M
        </button>
      </div>
    </header>
    <main class="wrap">
      <div class="row select">
        <button @click.stop="menu = !menu">
          <span class="flag">{{ flags[s.id] }}</span
          >{{ course.name }} <ChevronDown />
        </button>
        <small>{{ course.level }}</small>
        <div class="menu box" v-if="menu">
          <button
            v-for="(c, i) in courses"
            @click="
              s.id = i;
              page = 'Learn';
            "
          >
            {{ flags[i] }} {{ c.name }}<Check v-if="i === s.id" />
          </button>
        </div>
      </div>
      <section v-if="page === 'Learn'" class="hero">
        <Scene :french="!s.id" />
        <div class="copy">
          <b>UNIT 1 &nbsp; • &nbsp; {{ done }} / 5 LESSONS</b>
          <h1>{{ course.title }}</h1>
          <button @click="start(done === 5 ? -1 : done)">
            <Play fill="currentColor" />{{
              done === 5 ? "Review unit" : done ? "Continue" : "Start lesson"
            }}
          </button>
        </div>
      </section>
      <div class="layout">
        <section v-if="page === 'Learn'">
          <div class="row heading">
            <h2>Learning path</h2>
            <span>{{ done * 20 }}% complete</span>
          </div>
          <button
            class="lesson box"
            v-for="(l, i) in course.lessons"
            :disabled="i > done"
            :class="{ next: i === done, passed: i < done }"
            @click="start(i)"
          >
            <i
              ><component
                :is="
                  i < done
                    ? Check
                    : s.id > 1
                      ? Code
                      : [Hand, MessagesSquare, Heart, Coffee, Map][i]
                "
            /></i>
            <div>
              <b>LESSON {{ i + 1 }}</b>
              <h3>{{ l.title }}</h3>
            </div>
            <span v-if="i === done" class="pill">+10 XP</span
            ><component
              :is="i > done ? Lock : i < done ? RefreshCw : Play"
              :fill="i === done ? 'currentColor' : 'none'"
            />
          </button>
        </section>
        <section v-else-if="page === 'Practice'">
          <h2>Practice</h2>
          <div class="box pad">
            <h3>Mixed practice</h3>
            <p>Shuffle questions from your unlocked lessons.</p>
            <button class="primary" @click="start(-1)">
              Start practice <ArrowRight />
            </button>
          </div>
          <div class="box pad">
            <h3>Mistake review</h3>
            <p>
              {{
                mistakes.length
                  ? mistakes.length + " to revisit"
                  : "No mistakes to review in this course."
              }}
            </p>
            <button
              v-if="mistakes.length"
              class="primary"
              @click="start(-1, true)"
            >
              Review
            </button>
          </div>
        </section>
        <section v-else-if="page === 'Progress'">
          <h2>Your progress</h2>
          <div class="box pad">
            <h3>{{ streak }} day streak · {{ total }} XP</h3>
            <p>Saved on this browser</p>
            <button
              class="course"
              v-for="(c, i) in courses"
              @click="
                s.id = i;
                page = 'Learn';
              "
            >
              {{ flags[i] }} {{ c.name }}<span>{{ count(i) }} / 5</span>
            </button>
          </div>
        </section>
        <section v-else>
          <h2>Quests</h2>
          <div class="box pad">
            <h3>Course milestones</h3>
            <p>Finish each unit to collect its trophy.</p>
            <button
              class="course"
              v-for="(c, i) in courses"
              @click="
                s.id = i;
                page = 'Learn';
              "
            >
              <Trophy :color="count(i) === 5 ? 'orange' : '#bcbace'" />{{
                c.name
              }}<span>{{ count(i) }} / 5</span>
            </button>
          </div>
        </section>
        <aside>
          <div class="box pad">
            <div class="row heading">
              <h3>Daily goal</h3>
              <button aria-label="Edit daily goal" @click="edit = !edit">
                <Pencil />
              </button>
            </div>
            <div v-if="edit" class="row">
              <button
                v-for="n in [10, 20, 30, 50]"
                @click="
                  s.goal = n;
                  edit = false;
                "
              >
                {{ n }} XP
              </button>
            </div>
            <div class="row goal">
              <div
                class="ring"
                :style="{
                  '--p': Math.min(100, (today.xp / s.goal) * 100) + '%',
                }"
              >
                <Zap fill="#ffcb2e" color="#ffb400" />
              </div>
              <div>
                <h3>
                  {{ today.xp }} <span>/ {{ s.goal }} XP</span>
                </h3>
                {{
                  today.xp >= s.goal
                    ? "Goal achieved!"
                    : today.xp
                      ? "Keep going!"
                      : "Let’s get started!"
                }}
              </div>
            </div>
          </div>
          <div class="box pad">
            <div class="row heading">
              <h3>Daily quests</h3>
              <button v-if="page !== 'Quests'" @click="page = 'Quests'">
                View all
              </button>
            </div>
            <div v-for="[label, n, max, icon] in quests" class="row quest">
              <component :is="n >= max ? Check : icon" />
              <div>
                {{ label }}
                <div class="row">
                  <progress :value="n" :max="max" /><span
                    >{{ Math.min(n, max) }}/{{ max }}</span
                  >
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  </div>
  <div v-if="quiz" class="screen">
    <div class="quiz">
      <div class="row">
        <button aria-label="Close" @click="quiz = null"><X /></button
        ><progress :value="quiz.pos" :max="quiz.list.length" />{{ quiz.pos }}/{{
          quiz.list.length
        }}
      </div>
      <template v-if="current">
        <b>{{ quiz.title }}</b>
        <p>
          {{
            s.id === 0
              ? "Choose the English translation"
              : s.id === 1
                ? "Choose the matching meaning or sound"
                : "Choose the matching description"
          }}
        </p>
        <h2>{{ current.word }}</h2>
        <Voice
          v-if="course.lang"
          :key="current.id"
          :word="current.word"
          :lang="course.lang"
        />
        <button
          v-for="a in current.options"
          class="answer box"
          :disabled="checked"
          :class="{
            chosen: a === selected,
            correct: checked && a === current.answer,
          }"
          @click="selected = a"
        >
          {{ a }}
        </button>
        <p aria-live="polite" v-if="checked">
          {{
            selected === current.answer
              ? "Correct!"
              : "Correct answer — " + current.answer
          }}
        </p>
        <button class="primary" :disabled="!selected" @click="advance">
          {{ checked ? "Continue" : "Check answer" }}
        </button>
      </template>
      <template v-else
        ><img src="/star.svg" width="130" />
        <h2>{{ quiz.pass ? "Great work!" : "Keep practicing!" }}</h2>
        <p>
          {{ quiz.score }} / {{ quiz.list.length }} correct · +{{ quiz.xp }} XP
        </p>
        <p v-if="!quiz.pass">Score at least 75% to pass.</p>
        <button
          v-if="!quiz.pass && quiz.i >= 0"
          class="primary"
          @click="start(quiz.i)"
        >
          Try again</button
        ><button class="primary" @click="quiz = null">Done</button></template
      >
    </div>
  </div>
</template>
