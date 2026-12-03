<script>
  // Bandeau « site de démonstration » au-dessus du header.
  // Fermé, il reste masqué jusqu'à la fin de la session (il revient à la visite suivante).
  const KEY = "demo-banner-dismissed";
  let visible = $state(sessionStorage.getItem(KEY) !== "1");

  function dismiss() {
    visible = false;
    sessionStorage.setItem(KEY, "1");
  }
</script>

{#if visible}
  <div class="demo-banner" role="region" aria-label="Avertissement">
    <p>
      <span class="badge">Démo</span>
      <span class="long">
        Site de démonstration réalisé dans un cadre pédagogique : n'utilisez
        pas de vraies informations personnelles ni un mot de passe que vous
        utilisez ailleurs.
      </span>
      <span class="short">Projet pédagogique : n'utilisez pas de vraies données.</span>
    </p>
    <button class="close" onclick={dismiss} aria-label="Masquer l'avertissement">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>
  </div>
{/if}

<style>
  .demo-banner {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    padding: 0.5rem var(--page-gutter);
    background: #2a2016;
    border-bottom: 1px solid rgba(243, 197, 168, 0.25);
    font-size: 0.85rem;
  }

  p {
    margin: 0;
    line-height: 1.45;
    text-align: center;
  }

  .badge {
    display: inline-block;
    margin-right: 0.4rem;
    padding: 0.05rem 0.5rem;
    border-radius: 50px;
    background: var(--color-focus);
    color: #2a2016;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    vertical-align: 1px;
  }

  .close {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border-radius: 50%;
    background: transparent;
    box-shadow: none;
    opacity: 0.8;
  }

  .close:hover {
    opacity: 1;
    transform: none;
    background: rgba(233, 228, 219, 0.08);
    box-shadow: none;
  }

  .short {
    display: none;
  }

  @media (max-width: 600px) {
    .demo-banner {
      font-size: 0.78rem;
      padding-top: 0.3rem;
      padding-bottom: 0.3rem;
    }
    p {
      text-align: left;
    }
    .long {
      display: none;
    }
    .short {
      display: inline;
    }
  }
</style>
