<script lang="ts">
  import { latitudeBenchmarks } from '$lib/data/grower';
</script>

<aside class="latitude-card" aria-labelledby="latitude-card-title">
  <div class="latitude-card__copy">
    <p class="latitude-card__eyebrow">The Southern Opening · 31.5° N</p>
    <h3 id="latitude-card-title" class="latitude-card__title">Why Kagoshima harvests first</h3>
    <p class="latitude-card__lede">
      Spring climbs Japan from the south. Sitting nearly four degrees below the mainland tea belts
      of Uji and Shizuoka, Kagoshima cuts its winter-sweetened <em>ichibancha</em> weeks before the
      rest of the country wakes.
    </p>

    <ol class="latitude-card__list">
      {#each latitudeBenchmarks as item (item.id)}
        <li class={['latitude-card__row', item.ours && 'latitude-card__row--ours']}>
          <div class="latitude-card__place">
            <span class="latitude-card__region">
              {item.region}
              {#if item.ours}<span class="harvest__flag">Ours</span>{/if}
            </span>
            <span class="latitude-card__note">{item.note}</span>
          </div>
          <div class="latitude-card__coords">
            <span class="latitude-card__lat">{item.latitude}</span>
            <span class="latitude-card__flush">{item.flush}</span>
          </div>
        </li>
      {/each}
    </ol>
  </div>

  <figure class="latitude-card__map" aria-hidden="true">
    <svg
      viewBox="0 0 360 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="latitude-svg"
    >
      <!-- Latitude parallels across the archipelago -->
      <g class="latitude-svg__grid">
        <line x1="20" y1="68" x2="340" y2="68" />
        <line x1="20" y1="132" x2="340" y2="132" />
        <line x1="20" y1="214" x2="340" y2="214" class="latitude-svg__grid--ours" />
      </g>

      <g class="latitude-svg__ticks">
        <text x="24" y="61">36° N</text>
        <text x="24" y="125">34° N</text>
        <text x="24" y="207" class="latitude-svg__ticks--ours">31.5° N · SPRING OPENS</text>
      </g>

      <!-- Minimalist ink coastline: southwest Honshu, Shikoku, and Kyushu -->
      <g class="latitude-svg__land">
        <!-- Honshu arc (Chubu -> Kansai -> Chugoku) -->
        <path
          d="M326 42 C308 52, 296 72, 280 86 C264 98, 246 95, 229 102 C214 108, 204 122, 187 126 C168 130, 148 133, 129 144 C116 151, 108 156, 99 154 C96 147, 107 137, 122 128 C142 116, 168 111, 191 101 C214 91, 236 74, 262 60 C284 48, 305 36, 324 32 Z"
        />
        <!-- Shikoku -->
        <path
          d="M142 152 C156 146, 175 145, 187 151 C184 161, 168 168, 152 170 C142 169, 137 160, 142 152 Z"
        />
        <!-- Kyushu (highlighted subtly as the southern island) -->
        <path
          class="latitude-svg__kyushu"
          d="M92 163 C104 162, 116 171, 118 186 C120 201, 115 217, 108 231 C103 239, 97 238, 95 228 C94 221, 89 222, 86 230 C82 235, 77 228, 78 216 C79 202, 74 190, 77 177 C80 168, 86 164, 92 163 Z"
        />
      </g>

      <!-- Northward progression of the first flush (April -> May) -->
      <path
        class="latitude-svg__arc"
        d="M103 222 C148 196, 192 156, 224 114"
        stroke-dasharray="3 4"
      />

      <!-- Shizuoka (~35.0°N) -->
      <g class="latitude-svg__stop" transform="translate(274, 90)">
        <circle r="3" />
        <text x="10" y="3">Shizuoka · May</text>
      </g>

      <!-- Uji, Kyoto (~34.9°N) -->
      <g class="latitude-svg__stop" transform="translate(222, 107)">
        <circle r="3" />
        <text x="-8" y="-10" text-anchor="end">Uji · May</text>
      </g>

      <!-- Kagoshima / Horiguchi Seicha (~31.5°N) -->
      <g class="latitude-svg__origin" transform="translate(101, 224)">
        <circle r="17" class="latitude-svg__halo" />
        <circle r="9" class="latitude-svg__ring" />
        <circle r="3.6" class="latitude-svg__core" />
        <line x1="14" y1="0" x2="42" y2="0" class="latitude-svg__leader" />
        <text x="48" y="-3" class="latitude-svg__origin-name">Kagoshima</text>
        <text x="48" y="12" class="latitude-svg__origin-sub">Horiguchi Seicha · Late April</text>
      </g>
    </svg>
  </figure>
</aside>
