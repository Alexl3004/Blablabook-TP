<script>
  import { browser } from "$app/environment";
  import Carousel from "$lib/components/Carousel.svelte";
  import Dashboard from "$lib/components/home/Dashboard.svelte";
  import { openAuth } from "$lib/stores/authModal.svelte.js";

  $: isLoggedIn = browser && localStorage.getItem("token") !== null;
</script>

<svelte:head>
  <title>Accueil / Blablabook</title>
</svelte:head>
<div class="home-wrapper" class:is-connected={isLoggedIn}>
  {#if !isLoggedIn}
    <section class="welcome">
      <h1>Bienvenue sur <span>BlaBlaBook</span></h1>
      <div class="welcome-text">
        <p>
          Découvrez de nouveaux livres, explorez des univers variés et trouvez
          votre prochaine lecture en un instant.
        </p>
        <p>
          Créez un compte pour suivre vos lectures et constituer votre
          collection.
        </p>
      </div>
      <div class="welcome-actions">
        <button class="cta primary" onclick={() => openAuth("register")}>
          Créer un compte
        </button>
        <a class="cta secondary" href="/livres">Explorer le catalogue</a>
      </div>
      <p class="welcome-login">
        Déjà inscrit·e ?
        <button class="link-btn" onclick={() => openAuth("login")}>
          Se connecter
        </button>
      </p>
    </section>

    <section class="features" aria-label="Fonctionnalités">
      <a class="feature-card" href="/livres">
        <h3>Catalogue Immense</h3>
        <p>Accédez à des milliers de références pour tous les goûts.</p>
        <span class="feature-action">Parcourir le catalogue&nbsp;<span aria-hidden="true">→</span></span>
      </a>
      <button class="feature-card" onclick={() => openAuth("register")}>
        <h3>Ma Collection</h3>
        <p>
          Suivez vos livres en cours, gérez vos piles à lire, et classez vos
          lectures en pause, lues ou abandonnées.
        </p>
        <span class="feature-action">Créer ma collection&nbsp;<span aria-hidden="true">→</span></span>
      </button>
      <a class="feature-card" href="#suggestions">
        <h3>Suggestions</h3>
        <p>
          Laissez-vous surprendre par une sélection renouvelée à chaque visite.
        </p>
        <span class="feature-action">Voir les suggestions&nbsp;<span aria-hidden="true">→</span></span>
      </a>
    </section>
  {:else}
    <Dashboard />
  {/if}

  <section class="suggestions" id="suggestions">
    <div class="section-title"><h2>Suggestions de livres</h2></div>
    <Carousel />
  </section>
</div>

<style>
  .home-wrapper {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .welcome {
    max-width: 800px;
    margin: 1rem;
    background-color: var(--color-white);
    border-radius: 24px;
    box-shadow: var(--shadow);
    border: 1px solid rgba(233, 228, 219, 0.1);
    padding: 2rem;
    text-align: center;
  }

  .welcome h1 {
    font-size: 2.2rem;
    margin-bottom: 1.5rem;
    color: var(--color-text);
  }

  .welcome h1 span {
    color: var(--color-accent-text);
    font-weight: 800;
  }

  .welcome-text p {
    font-size: 1.1rem;
    line-height: 1.6;
    opacity: 0.9;
    margin: 0.5rem 0;
  }

  .welcome-actions {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }

  .cta {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0.7rem 1.6rem;
    border-radius: 50px;
    font-size: 1rem;
    font-weight: 700;
    transition:
      transform var(--transition-fast),
      box-shadow var(--transition-fast),
      border-color var(--transition-fast);
  }

  .cta.secondary {
    border: 1px solid var(--color-border-strong);
    background: var(--color-surface);
  }

  .cta.secondary:hover {
    border-color: var(--color-secondary);
  }

  .cta:active {
    transform: scale(0.97);
  }

  .welcome-login {
    margin: 1rem 0 0;
    font-size: 0.9rem;
    opacity: 0.8;
  }

  .link-btn {
    background: none;
    box-shadow: none;
    padding: 0;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .link-btn:hover {
    box-shadow: none;
    transform: none;
    color: var(--color-accent-text);
  }

  .suggestions {
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .section-title {
    display: flex;
    justify-content: start;
    margin-left: 1rem;
  }
  .suggestions :global(.carousel-container) {
    margin-top: 0;
  }

  h2 {
    font-size: 1.6rem;
    background: var(--color-white);
    padding: 0.8rem 2rem;
    border-radius: 50px;
    box-shadow: var(--shadow);
    border: 1px solid rgba(233, 228, 219, 0.1);
  }
  .features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1.5rem;
    max-width: 1000px;
    margin: 1rem;
  }

  .feature-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: var(--color-white);
    padding: 1.5rem;
    border-radius: 20px;
    box-shadow: var(--shadow);
    text-align: center;
    font: inherit;
    border: 1px solid var(--color-border);
    cursor: pointer;
    transition:
      transform 0.2s ease,
      border-color 0.2s ease,
      box-shadow 0.2s ease;
  }

  .feature-card:hover {
    transform: translateY(-3px);
    border-color: var(--color-secondary);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.45);
  }

  .feature-card:active {
    transform: scale(0.98);
  }

  .feature-card:focus-visible {
    outline: 2px solid var(--color-text);
    outline-offset: 3px;
  }

  .feature-action {
    margin-top: auto;
    padding-top: 0.75rem;
    font-size: 0.85rem;
    font-weight: 700;
  }

  .feature-action span {
    display: inline-block;
    transition: transform 0.2s ease;
  }

  .feature-card:hover .feature-action span {
    transform: translateX(3px);
  }

  .suggestions {
    scroll-margin-top: 1rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .feature-card,
    .feature-action span {
      transition: none;
    }
  }

  .feature-card h3 {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    color: var(--color-accent-text);
  }

  .feature-card p {
    font-size: 0.9rem;
    opacity: 0.8;
    line-height: 1.4;
  }
  .is-connected {
    margin-top: 1.5rem;
  }
  @media (max-width: 900px) {
    .welcome {
      padding: 2rem 1.5rem;
    }
    .welcome-text p {
      line-height: 1.5;
    }
    .welcome h1 {
      font-size: 1.6rem ;
    }
    h2 {
      font-size: 1.4rem ;
    }
    h3 {
      font-size: 1rem;
    }
    p {
      font-size: 0.8rem;
    }
  }

  @media (max-width: 600px) {
    .welcome {
      margin: 0.8rem;
      padding: 1rem;
    }
    .welcome-actions {
      flex-direction: column;
      align-items: stretch;
      gap: 0.6rem;
    }
    .cta {
      font-size: 0.9rem;
    }
    .welcome-text p {
      line-height: 1.3;
    }
    .welcome h1 {
      font-size: 1.3rem ;
    }

    h2 {
      font-size: 1rem ;
      padding: 0.6rem 1.5rem;
    }

    .features {
      grid-template-columns: repeat(2, 1fr);
      max-width: 600px;
      margin: 1rem;
    }
    .feature-card {
      padding: 0.75rem 0.5rem;
    }
    .feature-action {
      font-size: 0.75rem;
    }
    .feature-card h3 {
      font-size: 1rem;
    }
    .welcome-text p {
      font-size: 0.8rem;
    }
  }
</style>
