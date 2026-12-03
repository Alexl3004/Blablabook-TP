<script>
  import { goto } from "$app/navigation";
  import { api } from "$lib/service/api.service";
  import { cleanTitle } from "$lib/utils/text.js";

  // id : unique par instance (le header en affiche deux : desktop et tiroir mobile)
  // inline : suggestions dans le flux (tiroir mobile) plutôt qu'en surimpression
  let { id, tabindex = 0, inline = false, onNavigate = () => {} } = $props();

  const MIN_CHARS = 2;
  const MAX_SUGGESTIONS = 6;

  let query = $state("");
  let suggestions = $state([]);
  let loading = $state(false);
  let open = $state(false);
  let activeIndex = $state(-1);
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let debounceTimer;
  let requestId = 0;
  /** @type {HTMLDivElement} */
  let root;

  let trimmed = $derived(query.trim());
  // Dernière option : « Voir tous les résultats »
  let optionCount = $derived(suggestions.length + 1);
  let showPanel = $derived(open && trimmed.length >= MIN_CHARS);

  function onInput() {
    activeIndex = -1;
    clearTimeout(debounceTimer);
    if (trimmed.length < MIN_CHARS) {
      suggestions = [];
      loading = false;
      return;
    }
    open = true;
    loading = true;
    debounceTimer = setTimeout(fetchSuggestions, 250);
  }

  async function fetchSuggestions() {
    const current = ++requestId;
    try {
      const data = await api.search(trimmed, { limit: MAX_SUGGESTIONS });
      // Ignore les réponses arrivées après une frappe plus récente
      if (current !== requestId) return;
      suggestions = (data || []).slice(0, MAX_SUGGESTIONS);
    } catch {
      if (current === requestId) suggestions = [];
    } finally {
      if (current === requestId) loading = false;
    }
  }

  function reset() {
    clearTimeout(debounceTimer);
    requestId++;
    query = "";
    suggestions = [];
    loading = false;
    open = false;
    activeIndex = -1;
  }

  function goToResults() {
    if (!trimmed) return;
    const url = `/search?q=${encodeURIComponent(trimmed)}`;
    reset();
    onNavigate();
    goto(url, { invalidateAll: true });
  }

  function goToBook(book) {
    reset();
    onNavigate();
    goto(`/livre/${book.id}`);
  }

  function selectActive() {
    if (activeIndex >= 0 && activeIndex < suggestions.length) {
      goToBook(suggestions[activeIndex]);
    } else {
      goToResults();
    }
  }

  function onKeydown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      selectActive();
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        open = false;
        activeIndex = -1;
      }
    } else if (e.key === "ArrowDown" && showPanel) {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % optionCount;
    } else if (e.key === "ArrowUp" && showPanel) {
      e.preventDefault();
      activeIndex = activeIndex <= 0 ? optionCount - 1 : activeIndex - 1;
    }
  }

  function onFocusOut(e) {
    if (!root.contains(e.relatedTarget)) {
      open = false;
      activeIndex = -1;
    }
  }
</script>

<div class="search-box" bind:this={root} onfocusout={onFocusOut}>
  <div class="search">
    <input
      {id}
      type="search"
      class="search-input"
      placeholder="Titre ou auteur…"
      aria-label="Rechercher un livre par titre ou auteur"
      autocomplete="off"
      role="combobox"
      aria-expanded={showPanel}
      aria-controls="{id}-listbox"
      aria-autocomplete="list"
      aria-activedescendant={showPanel && activeIndex >= 0
        ? `${id}-opt-${activeIndex}`
        : undefined}
      bind:value={query}
      oninput={onInput}
      onkeydown={onKeydown}
      onfocus={() => (open = true)}
      {tabindex}
    />
    <button
      class="search-btn"
      onclick={goToResults}
      aria-label="Rechercher"
      {tabindex}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    </button>
  </div>

  {#if showPanel}
    <ul class="panel" class:inline id="{id}-listbox" role="listbox" aria-label="Suggestions">
      {#if loading && suggestions.length === 0}
        <li class="info" role="presentation">Recherche…</li>
      {:else if !loading && suggestions.length === 0}
        <li class="info" role="presentation">
          Aucun livre ne correspond à « {trimmed} »
        </li>
      {/if}

      {#each suggestions as book, i (book.id)}
        <!-- Le clavier est géré par le champ (motif combobox ARIA) : flèches, Entrée, Échap -->
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <li
          id="{id}-opt-{i}"
          role="option"
          aria-selected={activeIndex === i}
          class="option"
          class:active={activeIndex === i}
          onpointerdown={(e) => e.preventDefault()}
          onclick={() => goToBook(book)}
          onpointerenter={() => (activeIndex = i)}
        >
          <img src={book.cover} alt="" loading="lazy" width="32" height="48" />
          <span class="text">
            <span class="title">{cleanTitle(book.title)}</span>
            <span class="meta"
              >{book.author}{book.publish_year
                ? ` · ${book.publish_year}`
                : ""}</span
            >
          </span>
        </li>
      {/each}

      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <li
        id="{id}-opt-{suggestions.length}"
        role="option"
        aria-selected={activeIndex === suggestions.length}
        class="option all"
        class:active={activeIndex === suggestions.length}
        onpointerdown={(e) => e.preventDefault()}
        onclick={goToResults}
        onpointerenter={() => (activeIndex = suggestions.length)}
      >
        Voir tous les résultats pour « {trimmed} »
      </li>
    </ul>
  {/if}
</div>

<style>
  .search-box {
    position: relative;
    width: 100%;
  }

  .search {
    display: flex;
    align-items: center;
    background: var(--color-white);
    border: 1px solid var(--color-border);
    border-radius: 50px;
    padding: 2px 6px 2px 18px;
    box-shadow: 0 0 0 2px var(--color-border);
    transition:
      box-shadow var(--transition-base),
      border-color var(--transition-base);
  }

  .search:hover {
    box-shadow: var(--shadow);
  }

  /* Un seul indicateur : la pilule quand on tape dans le champ.
     Le bouton loupe garde son propre contour quand il a le focus. */
  .search:has(.search-input:focus) {
    border-color: var(--focus-border);
    box-shadow: var(--focus-ring);
  }

  .search-input:focus,
  .search-input:focus-visible {
    border-color: transparent;
    box-shadow: none;
  }

  .search-input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    padding: 10px 0;
    font-size: 0.95rem;
    background: transparent;
    color: var(--color-text);
  }

  /* Masque la croix native des champs type="search" */
  .search-input::-webkit-search-cancel-button {
    appearance: none;
  }

  .search-input::placeholder {
    color: var(--color-text);
    opacity: 0.6; /* 5.6:1 */
  }

  .search-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: none;
    box-shadow: none;
    margin-left: 8px;
  }

  .search-btn:hover {
    transform: scale(1.05);
    background: var(--color-secondary);
    box-shadow: none;
  }

  .search-btn:active {
    transform: scale(0.95);
  }

  .panel {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    right: 0;
    min-width: 280px;
    z-index: 50;
    margin: 0;
    padding: 6px;
    list-style: none;
    background: var(--color-white);
    border: 1px solid var(--color-border-strong);
    border-radius: 14px;
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
    transform-origin: top center;
    animation: panel-in 0.15s ease-out;
  }

  .panel.inline {
    position: static;
    min-width: 0;
    margin-top: 8px;
    box-shadow: none;
  }

  @keyframes panel-in {
    from {
      opacity: 0;
      transform: translateY(-4px) scale(0.98);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .panel {
      animation: none;
    }
  }

  .info {
    padding: 0.7rem 0.75rem;
    font-size: 0.85rem;
    opacity: 0.7;
  }

  .option {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.45rem 0.6rem;
    border-radius: 10px;
    cursor: pointer;
  }

  .option.active {
    background: var(--color-surface);
    box-shadow: inset 2px 0 0 var(--color-secondary);
  }

  .option img {
    width: 32px;
    height: 48px;
    object-fit: cover;
    border-radius: 4px;
    background: var(--color-placeholder);
    flex-shrink: 0;
  }

  .text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .title,
  .meta {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .title {
    font-size: 0.9rem;
    font-weight: 600;
  }

  .meta {
    font-size: 0.78rem;
    opacity: 0.65;
  }

  .option.all {
    margin-top: 4px;
    padding: 0.6rem;
    border-top: 1px solid var(--color-border);
    border-radius: 0 0 10px 10px;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--color-text);
  }
</style>
