<script>
  let token = $state(localStorage.getItem("token"));

  const socials = [
    { name: "Instagram", href: "https://www.instagram.com/" },
    { name: "Facebook", href: "https://www.facebook.com/?locale=fr_FR" },
    { name: "TikTok", href: "https://www.tiktok.com/fr/" },
    { name: "X (Twitter)", href: "https://x.com/?lang=fr" },
  ];
</script>

<footer>
  <div class="footer-grid">
    <section class="col brand" aria-labelledby="footer-contact">
      <p class="brand-name">Blablabook</p>
      <p class="tagline">Votre bibliothèque personnelle, toujours à portée de main.</p>

      <h2 id="footer-contact">Contact</h2>
      <p><a href="mailto:blablabook&#64;book.com">blablabook@book.com</a></p>

      <h2>Suivez-nous</h2>
      <ul class="socials">
        {#each socials as social (social.name)}
          <li>
            <a href={social.href} aria-label={social.name} rel="noopener">
              {#if social.name === "Instagram"}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              {:else if social.name === "Facebook"}
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.3-1.6 1.6-1.6h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.9v3h2.6V21h3z" />
                </svg>
              {:else if social.name === "TikTok"}
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.5 3c.3 2.1 1.6 3.6 3.8 3.8v3c-1.4 0-2.7-.4-3.8-1.1v6.1a5.7 5.7 0 1 1-5.7-5.7l.6.1v3.1a2.7 2.7 0 1 0 2 2.5V3h3.1z" />
                </svg>
              {:else}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                  <path d="M4 4h4l12 16h-4z" />
                  <path d="M20 4l-6.5 7M10.5 13L4 20" />
                </svg>
              {/if}
            </a>
          </li>
        {/each}
      </ul>
    </section>

    <nav class="col" aria-labelledby="footer-nav">
      <h2 id="footer-nav">Plan du site</h2>
      <ul class="links">
        <li><a href="/">Accueil</a></li>
        <li><a href="/livres">Catalogue</a></li>
        {#if token}
          <li><a href="/collection">Ma collection</a></li>
          <li><a href="/profil">Mon profil</a></li>
        {/if}
      </ul>
    </nav>

    <section class="col legal" aria-labelledby="footer-legal">
      <h2 id="footer-legal">Mentions légales</h2>
      <p>
        Site réalisé dans le cadre d'un projet pédagogique. Conformément au
        <a
          href="https://www.economie.gouv.fr/entreprises/gerer-son-entreprise-au-quotidien/assurer-sa-cybersecurite-et-la-protection-de-ses/le#:~:text=dit%20la%20loi-,Le%20RGPD%2C%20qu%27est%2Dce%20que%20c%27est,dans%20toute%20l%27Union%20europ%C3%A9enne."
          >RGPD</a
        >
        et aux recommandations de la <a href="https://www.cnil.fr/fr">CNIL</a>,
        ce site respecte les principes de protection des données et
        d'accessibilité numérique.
      </p>

      <h2>Droit applicable</h2>
      <p>
        Les présentes <a
          href="https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/rediger-des-conditions-generales-dutilisation"
          >CGU</a
        >
        sont soumises au droit français.
      </p>
    </section>
  </div>

  <div class="copyright">
    <p>&copy; 2026 Blablabook</p>
  </div>
</footer>

<style>
  footer {
    margin-top: 3rem;
    width: 100%;
    font-size: 0.9rem;
    background: var(--color-primary);
    border-top: 1px solid var(--color-border);
  }

  .footer-grid {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr 1.5fr;
    gap: 2rem 3rem;
    max-width: 1200px;
    margin: 0 auto;
    padding: 2.5rem 1.5rem 2rem;
  }

  .col {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
  }

  h2 {
    margin: 1.25rem 0 0.6rem;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-accent-text);
  }

  /* Le premier titre de chaque colonne s'aligne sur le haut de la grille */
  .col > h2:first-child {
    margin-top: 0;
  }

  p {
    margin: 0;
    line-height: 1.6;
    opacity: 0.85; /* 9.9:1 */
  }

  .brand-name {
    font-size: 1.15rem;
    font-weight: 800;
    opacity: 1;
  }

  .tagline {
    margin-top: 0.25rem;
  }

  a {
    color: var(--color-text);
    text-decoration: underline;
    text-decoration-color: var(--color-border-strong);
    text-underline-offset: 3px;
    transition: text-decoration-color var(--transition-base);
  }

  a:hover {
    text-decoration-color: var(--color-accent-text);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .links {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .links a {
    display: inline-block;
    padding: 0.15rem 0;
    text-decoration: none;
  }

  .links a:hover {
    color: var(--color-accent-text);
  }

  /* ── Réseaux sociaux : icônes claires, cibles de 44px ── */
  .socials {
    display: flex;
    gap: 0.5rem;
  }

  .socials a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid var(--color-border-strong);
    background: var(--color-surface);
    transition:
      border-color var(--transition-base),
      background var(--transition-base),
      transform var(--transition-fast);
  }

  .socials a:hover {
    border-color: var(--color-accent-text);
    background: var(--color-placeholder);
  }

  .socials a:active {
    transform: scale(0.94);
  }

  .socials svg {
    width: 20px;
    height: 20px;
  }

  .copyright {
    border-top: 1px solid var(--color-border);
    padding: 1rem;
    text-align: center;
  }

  .copyright p {
    font-size: 0.8rem;
    opacity: 0.75; /* 8.2:1 */
  }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .footer-grid {
      grid-template-columns: 1fr 1fr;
    }
    .brand {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 560px) {
    .footer-grid {
      grid-template-columns: 1fr;
      padding: 2rem 1.25rem 1.5rem;
      gap: 1.75rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .socials a {
      transition: none;
    }
  }
</style>
