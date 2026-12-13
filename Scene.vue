<script setup>
defineProps(["french"]);
</script>
<template>
  <svg class="scene" viewBox="0 0 620 230" aria-hidden="true">
    <defs>
      <pattern id="win" width="17" height="22" patternUnits="userSpaceOnUse">
        <rect width="7" height="12" rx="3" fill="#5842bc" opacity=".55" />
      </pattern>
      <g id="house">
        <path fill="#b9a2ff" d="M0 10h64v95H0z" />
        <path fill="url(#win)" d="M0 19h64v85H0z" />
        <path fill="#6042c2" d="M-3 15L6 -4H57L67 15Z M42 0v-15h8V0Z" />
      </g>
      <path
        id="cloud"
        fill="#ece0ff"
        d="M0 27Q4 10 24 13C28 -6 63 -6 66 16Q85 12 91 27Z"
      />
      <path
        id="spark"
        fill="#fff5aa"
        d="M0 -14Q1 -2 10 0Q1 2 0 14Q-2 2 -10 0Q-2 -2 0 -14"
      />
    </defs>
    <g opacity=".33">
      <use href="#cloud" x="125" y="98" />
      <use href="#cloud" x="414" y="62" />
      <use href="#cloud" x="565" y="25" />
    </g>
    <path
      fill="#f3a5ff"
      opacity=".36"
      d="M0 230Q140 160 270 182T473 148T650 129V230"
    />
    <g v-if="french" fill="#4a329c" transform="translate(508 18)">
      <path
        fill-rule="evenodd"
        d="M-3 25H3Q12 158 78 212H40Q0 140 -40 212H-78Q-12 158 -3 25M0 83L-17 153H17Z"
      />
      <path
        stroke="#4a329c"
        stroke-width="4"
        d="M0 30V0M-16 116H16M-21 136H21M-8 118L16 137M8 118L-16 137"
      />
      <path d="M-7 22H7V33H-7ZM-22 107H22V115H-22ZM-42 150H42V160H-42Z" />
    </g>
    <g opacity=".75">
      <use
        v-for="(y, i) in [219, 198, 169, 185, 158, 175, 195, 186, 202, 171]"
        :key="i"
        href="#house"
        :x="i * 65"
        :y="y"
      />
    </g>
    <g fill="#5234b6">
      <circle
        v-for="(r, i) in [12, 22, 18, 32, 28, 40, 28, 51]"
        :key="i"
        :r="r"
        :cx="i * 38 + 370"
        cy="236"
      />
      <circle cx="595" cy="200" r="36" />
      <circle cx="623" cy="167" r="38" />
    </g>
    <path
      d="M20 171Q77 104 119 146C150 182 83 180 110 147Q144 105 232 144"
      stroke="white"
      opacity=".65"
      stroke-width="2.5"
      stroke-dasharray="6 8"
      stroke-linecap="round"
      fill="none"
    />
    <use class="hideSmall" href="#spark" x="174" y="55" />
    <use href="#spark" x="390" y="117" />
    <use href="#spark" x="572" y="87" />
    <use class="hideSmall" href="#spark" x="72" y="89" />
    <use href="#spark" x="409" y="25" />
    <g transform="translate(216 31) rotate(12 90 90)">
      <image href="/star.svg" width="184" height="184" />
      <g v-if="french" transform="rotate(-27 74 40)">
        <rect x="37" y="39" width="87" height="14" rx="7" fill="#211853" />
        <path
          fill="#30216a"
          d="M31 40Q8 23 48 10Q77 0 111 14Q148 27 121 44Q72 37 31 40"
        />
        <path
          stroke="#57449e"
          fill="none"
          stroke-width="6"
          stroke-linecap="round"
          d="M37 24Q49 15 62 16M76 10Q76 1 86 -2"
        />
      </g>
    </g>
  </svg>
</template>
