<script>
  import { onMount } from "svelte";
  import { api } from "$lib/service/api.service";
  import { cleanTitle } from "$lib/utils/text.js";
  import CardBook from "$lib/components/CardBook.svelte";

  // Statuts dans l'ordre d'affichage des compteurs
  const STATUSES = [
    { value: "à lire", label: "À lire" },
    { value: "en cours", label: "En cours" },
    { value: "lu", label: "Lus" },
    { value: "en pause", label: "En pause" },
    { value: "abandonné", label: "Abandonnés" },
  ];
  const PILE_LIMIT = 10;

  /** @type {Array<{ id: number, title: string, author: string, cover: string, collectStatus: string }>} */
  let books = $state([]);
  let loading = $state(true);
  let failed = $state(false);
  let announcement = $state(""); // lu par les lecteurs d'écran après une action
  let pending = $state(new Set()); // livres dont le statut est en cours d'envoi

  let counts = $derived(
    Object.fromEntries(
      STATUSES.map((s) => [
        s.value,
        books.filter((b) => b.collectStatus === s.value).length,
      ]),
    ),
  );
  let reading = $derived(books.filter((b) => b.collectStatus === "en cours"));
  let pile = $derived(books.filter((b) => b.collectStatus === "à lire"));


  onMount(async () => {
    try {
      const collection = await api.getCollection();
      books = collection?.books || [];
    } catch {
      failed = true;
    } finally {
      loading = false;
    }
  });

  async function changeStatus(book, status, message) {
    if (pending.has(book.id)) return;
    const previous = book.collectStatus;
    pending = new Set(pending).add(book.id);
    // Mise à jour immédiate, annulée si l'API refuse
    books = books.map((b) =>
      b.id === book.id ? { ...b, collectStatus: status } : b,
    );
    try {
      await api.updateCollectionStatus(book.id, status);
      announcement = message;
    } catch {
      books = books.map((b) =>
        b.id === book.id ? { ...b, collectStatus: previous } : b,
      );
      announcement = "La mise à jour a échoué, réessayez.";
    } finally {
      const next = new Set(pending);
      next.delete(book.id);
      pending = next;
    }
  }

  const statusHref = (value) =>
    `/collection?statut=${encodeURIComponent(value)}`;
</script>

<p class="sr-only" role="status" aria-live="polite">{announcement}</p>

{#if loading}
  <div class="dashboard" aria-busy="true" aria-label="Chargement de votre espace">
    <div class="tiles">
      {#each STATUSES as s (s.value)}
        <div class="tile skeleton-block" style="height: 84px"></div>
      {/each}
    </div>
  </div>
{:else if !failed}
  <div class="dashboard">
    <h1 class="sr-only">Mon espace lecture</h1>

    {#if books.length === 0}
      <section class="empty-collection" aria-label="Collection vide">
        <p>
          Votre bibliothèque est encore vide : trouvez votre prochaine lecture
          dans le catalogue.
        </p>
        <a class="btn-cta" href="/livres">Explorer le catalogue</a>
      </section>
    {:else}
      <!-- Compteurs par statut -->
      <nav class="tiles" aria-label="Ma collection par statut">
        {#each STATUSES as s (s.value)}
          <a class="tile" href={statusHref(s.value)}>
            <span class="tile-count">{counts[s.value]}</span>
            <span class="tile-label">{s.label}</span>
          </a>
        {/each}
      </nav>

      <!-- Continuer ma lecture -->
      <section class="block" aria-labelledby="reading-title">
        <div class="block-head">
          <h2 id="reading-title">Continuer ma lecture</h2>
          {#if reading.length > 0}
            <a class="see-all" href={statusHref("en cours")}>Tout voir</a>
          {/if}
        </div>

        {#if reading.length > 0}
          <ul class="reading-list">
            {#each reading as book (book.id)}
              <li class="reading-card">
                <a class="reading-cover" href="/livre/{book.id}" tabindex="-1" aria-hidden="true">
                  <img src={book.cover} alt="" loading="lazy" width="72" height="108" />
                </a>
                <div class="reading-info">
                  <a class="reading-title" href="/livre/{book.id}">{cleanTitle(book.title)}</a>
                  <span class="reading-author">{book.author}</span>
                  <button
                    class="btn-action"
                    disabled={pending.has(book.id)}
                    onclick={() =>
                      changeStatus(book, "lu", `« ${cleanTitle(book.title)} » marqué comme lu`)}
                  >
                    ✓ Marquer comme lu
                  </button>
                </div>
              </li>
            {/each}
          </ul>
        {:else}
          <p class="empty-hint">
            Aucune lecture en cours.
            {#if pile.length > 0}
              Piochez dans votre pile à lire ci-dessous.
            {:else}
              <a href="/livres">Trouver un livre</a>
            {/if}
          </p>
        {/if}
      </section>

      <!-- Ma pile à lire -->
      {#if pile.length > 0}
        <section class="block" aria-labelledby="pile-title">
          <div class="block-head">
            <h2 id="pile-title">
              Ma pile à lire <span class="count">{pile.length}</span>
            </h2>
            {#if pile.length > PILE_LIMIT}
              <a class="see-all" href={statusHref("à lire")}>Tout voir</a>
            {/if}
          </div>
          <ul class="pile">
            {#each pile.slice(0, PILE_LIMIT) as book (book.id)}
              <li class="pile-item">
                <CardBook {book} />
                <button
                  class="btn-action secondary"
                  disabled={pending.has(book.id)}
                  onclick={() =>
                    changeStatus(book, "en cours", `« ${cleanTitle(book.title)} » ajouté à vos lectures en cours`)}
                >
                  Je commence
                </button>
              </li>
            {/each}
          </ul>
        </section>
      {/if}
    {/if}
  </div>
{/if}

<style>
  .dashboard {
    width: 100%;
    box-sizing: border-box;
    padding: 0 var(--page-gutter);
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  /* ── Collection vide ── */
  .empty-collection {
    background: var(--color-white);
    border: 1px solid var(--color-border);
    border-radius: 20px;
    padding: 1.5rem 1.75rem;
    box-shadow: var(--shadow);
  }

  .empty-collection p {
    margin: 0;
    font-size: 1rem;
    opacity: 0.85;
  }

  .btn-cta {
    display: inline-flex;
    margin-top: 1rem;
    padding: 0.7rem 1.4rem;
    border-radius: 50px;
    background: var(--color-secondary);
    font-weight: 700;
  }

  /* ── Compteurs ── */
  .tiles {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 0.75rem;
  }

  .tile {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    padding: 1rem 1.1rem;
    border-radius: 16px;
    background: var(--color-white);
    border: 1px solid var(--color-border);
    transition:
      border-color var(--transition-base),
      transform var(--transition-fast);
  }

  a.tile:hover {
    border-color: var(--color-secondary);
    transform: translateY(-2px);
  }

  a.tile:active {
    transform: scale(0.98);
  }

  .tile-count {
    font-size: 1.8rem;
    font-weight: 800;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  .tile-label {
    font-size: 0.85rem;
    opacity: 0.8;
  }

  /* ── Blocs ── */
  .block-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.9rem;
  }

  .block h2 {
    margin: 0;
    font-size: 1.3rem;
  }

  .count {
    margin-left: 0.3rem;
    padding: 0.1rem 0.55rem;
    border-radius: 50px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    font-size: 0.8rem;
    font-weight: 700;
    vertical-align: middle;
  }

  .see-all {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--color-accent-text);
    white-space: nowrap;
  }

  .empty-hint {
    margin: 0;
    padding: 1rem 1.25rem;
    border-radius: 14px;
    border: 1px dashed var(--color-border-strong);
    opacity: 0.85;
  }

  .empty-hint a {
    color: var(--color-accent-text);
    font-weight: 700;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  /* ── Continuer ma lecture ── */
  .reading-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 0.9rem;
  }

  .reading-card {
    display: flex;
    gap: 1rem;
    padding: 0.85rem;
    border-radius: 16px;
    background: var(--color-white);
    border: 1px solid var(--color-border);
  }

  .reading-cover img {
    display: block;
    width: 72px;
    height: 108px;
    object-fit: cover;
    border-radius: 8px;
    background: var(--color-placeholder);
  }

  .reading-info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.2rem;
    min-width: 0;
  }

  .reading-title {
    font-weight: 700;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .reading-title:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .reading-author {
    font-size: 0.85rem;
    opacity: 0.75;
  }

  .btn-action {
    margin-top: auto;
    min-height: 40px;
    padding: 0.5rem 1rem;
    border-radius: 50px;
    font-size: 0.85rem;
    font-weight: 700;
  }

  .btn-action:disabled {
    opacity: 0.6;
    cursor: progress;
  }

  .btn-action.secondary {
    margin-top: 0.5rem;
    width: 100%;
    background: var(--color-surface);
    border: 1px solid var(--color-border-strong);
    box-shadow: none;
  }

  .btn-action.secondary:hover:not(:disabled) {
    border-color: var(--color-secondary);
  }

  /* ── Pile à lire : rangée qui défile horizontalement ── */
  .pile {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 160px;
    gap: 1rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding-bottom: 0.75rem;
    overscroll-behavior-x: contain;
  }

  .pile-item {
    scroll-snap-align: start;
    display: flex;
    flex-direction: column;
  }

  /* ── Squelettes ── */
  .skeleton-block {
    background: var(--color-placeholder);
    border: none;
    animation: pulse 1.4s ease-in-out infinite;
  }

  @keyframes pulse {
    50% {
      opacity: 0.55;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .skeleton-block {
      animation: none;
    }
    .tile {
      transition: none;
    }
  }

  @media (max-width: 700px) {
    .tiles {
      grid-template-columns: repeat(3, 1fr);
    }
    .tile {
      padding: 0.75rem;
    }
    .tile-count {
      font-size: 1.4rem;
    }
    .reading-list {
      grid-template-columns: 1fr;
    }
    .pile {
      grid-auto-columns: 130px;
    }
  }
</style>
