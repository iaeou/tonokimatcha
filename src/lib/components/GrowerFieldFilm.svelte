<script lang="ts">
  import { onMount } from 'svelte';
  import type { GrowerFilm } from '$lib/data/grower';

  interface Props {
    film: GrowerFilm;
  }

  let { film }: Props = $props();

  let container = $state<HTMLElement | null>(null);
  let videoEl = $state<HTMLVideoElement | null>(null);
  let loaded = $state(false);
  let playing = $state(false);
  let painting = $state(false);
  let userPaused = $state(false);

  function togglePlayback() {
    if (!loaded) {
      loaded = true;
    }

    // Wait a microtask if src just attached so the element picks up the source.
    queueMicrotask(() => {
      if (!videoEl) return;

      if (videoEl.paused) {
        userPaused = false;
        videoEl.play().catch(() => {});
      } else {
        userPaused = true;
        videoEl.pause();
      }
    });
  }

  onMount(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      userPaused = true;
    }

    if (!container || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!reduced && !loaded) {
              loaded = true;
            }
            queueMicrotask(() => {
              if (!reduced && !userPaused && videoEl?.paused) {
                videoEl.play().catch(() => {});
              }
            });
          } else if (videoEl && !videoEl.paused) {
            videoEl.pause();
          }
        }
      },
      { rootMargin: '240px 0px', threshold: 0.05 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  });
</script>

<figure class="grower-plate grower-plate--film" bind:this={container}>
  <div class="grower-plate__head">
    <span class="grower-plate__label">{film.label}</span>
    <button
      type="button"
      class="grower-plate__control"
      onclick={togglePlayback}
      aria-label={playing ? 'Pause silent field film' : 'Play silent field film'}
    >
      {playing ? 'Pause film' : 'Play film'}
    </button>
  </div>

  <div class="grower-plate__media">
    <img
      src={film.posterSrc}
      width={film.width}
      height={film.height}
      alt={film.alt}
      loading="lazy"
      decoding="async"
    />
    <video
      bind:this={videoEl}
      class={['grower-plate__video', painting && 'grower-plate__video--painting']}
      src={loaded ? film.videoSrc : undefined}
      muted
      loop
      playsinline
      preload="none"
      aria-hidden="true"
      onplay={() => {
        playing = true;
      }}
      onplaying={() => {
        playing = true;
        painting = true;
      }}
      onpause={() => {
        playing = false;
      }}
    ></video>
  </div>

  <figcaption class="grower-plate__caption">{film.caption}</figcaption>
</figure>
