<script>
  import { api } from "$lib/service/api.service";
  import CardBook from "$lib/components/CardBook.svelte";
  import CardSkeleton from "$lib/components/CardSkeleton.svelte";
  import { page } from "$app/stores"; 

  let books = $state([]);
  let loading = $state(false);
  let query = $state("");

  const currentQuery = $derived($page.url.searchParams.get("q") || "");

  $effect(() => {
    query = currentQuery;
    if (query) {
      fetchBooks();
    } else {
      books = [];
    }
  });

  async function fetchBooks() {
    loading = true;
    try {
      const data = await api.search(query);
      books = data || [];
    } catch (err) {
      console.error("Erreur recherche:", err);
      books = [];
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>{query ? `Recherche « ${query} »` : "Recherche"} / Blablabook</title>
</svelte:head>
<section aria-labelledby="search-title">
  <div class="title-container">
    {#if !query}
      <h2 id="search-title">Recherche</h2>
    {:else}
      <h2 id="search-title">Résultats pour « {query} »</h2>
    {/if}
  </div>

  {#if query && !loading && books.length > 0}
    <p class="result-count" role="status">
      {books.length >= 100 ? "100+ livres trouvés" : `${books.length} livre${books.length > 1 ? "s" : ""} trouvé${books.length > 1 ? "s" : ""}`}
    </p>
  {/if}

  {#if loading}
    <div class="grid" aria-busy="true" aria-label="Recherche en cours">
      {#each Array(8) as _, i (i)}
        <div class="card-wrapper"><CardSkeleton /></div>
      {/each}
    </div>
  {:else if !query}
    <div class="empty-state">
      <p>
        Tapez un titre ou un nom d'auteur dans la barre de recherche, en haut
        de la page.
      </p>
      <a href="/livres" class="browse-link">Explorer le catalogue</a>
    </div>
  {:else if books.length === 0}
    <div class="empty-state" role="status">
      <p class="empty-title">Aucun livre trouvé pour « {query} »</p>
      <ul class="tips">
        <li>Vérifiez l'orthographe</li>
        <li>Essayez seulement le nom de famille de l'auteur</li>
        <li>Utilisez moins de mots</li>
      </ul>
      <a href="/livres" class="browse-link">Explorer le catalogue</a>
    </div>
  {:else}
    <div class="grid">
      {#each books as book (book.id)}
        <article class="card-wrapper">
          <CardBook {book} />
        </article>
      {/each}
    </div>
  {/if}
</section>

<style>
  section {
    min-height: 80vh;
    padding-bottom: 4rem;
  }

  .title-container {
    display: flex;
    justify-content: center;
    margin: 2rem 0;
  }

  h2 {
    font-size: 2rem;
    background: var(--color-white);
    padding: 0.8rem 2.5rem;
    border-radius: 20px;
    box-shadow: var(--shadow);
    border: 1px solid rgba(233, 228, 219, 0.05);
    text-align: center;
  }

  /* --- Grille Harmonisante (Copie conforme de Collection) --- */
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 2.5rem 1.2rem;
    padding: 0 var(--page-gutter);
    justify-items: center;
  }

  .card-wrapper {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
  }

  /* --- États --- */

  .empty-state {
    text-align: center;
    padding: 4rem 1rem;
  }

  /* Opacité sur le texte seulement : sur le conteneur, elle faisait tomber le lien sous 4.5:1 */
  .empty-state p {
    opacity: 0.85;
  }

  .result-count {
    text-align: center;
    margin: -0.5rem 0 1.5rem;
    font-size: 0.9rem;
    opacity: 0.7;
  }

  .empty-title {
    font-weight: 700;
    opacity: 1;
  }

  .tips {
    list-style: none;
    padding: 0;
    margin: 0.5rem 0 1.5rem;
    font-size: 0.9rem;
    line-height: 1.8;
    opacity: 0.75;
  }

  .browse-link {
    display: inline-block;
    margin-top: 1rem;
    color: var(--color-accent-text);
    font-weight: 700;
    text-decoration: none;
    background-color: var(--color-white);
    padding: 1rem 2rem;
    border-radius: 50px;
    box-shadow: var(--shadow);
    transition: 0.3s;
    border: 2px solid transparent;
  }

  .browse-link:hover {
    border-color: var(--color-secondary);
  }

  /* --- Responsive (Copie conforme de Collection) --- */
  @media (max-width: 1500px) {
    .grid {
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    }
  }

  @media (max-width: 1000px) {
    .grid {
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    }
    h2 {
      font-size: 1.8rem;
      padding: 0.8rem 2.5rem;
    }
  }

  @media (max-width: 700px) {
    .grid {
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 1.5rem 1rem;
    }
    h2 {
      font-size: 1.6rem;
      padding: 0.6rem 2rem;
    }
  }

  @media (max-width: 480px) {
    .grid {
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 1rem 0.8rem;
    }
    h2 {
      font-size: 1.4rem;
      padding: 0.5rem 1.5rem;
    }
  }
</style>
