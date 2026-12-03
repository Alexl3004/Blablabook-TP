<!-- Carte fantôme affichée pendant le chargement : même gabarit que CardBook. -->
<div class="book-card skeleton-card" aria-hidden="true">
  <div class="cover shimmer"></div>
  <div class="card-content">
    <span class="line shimmer"></span>
    <span class="line short shimmer"></span>
  </div>
</div>

<style>
  .skeleton-card {
    background: var(--color-white);
    border-radius: 16px;
    border: 1px solid rgba(233, 228, 219, 0.08);
    overflow: hidden;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .cover {
    width: 100%;
    aspect-ratio: 2 / 3;
  }

  .card-content {
    padding: 0.8rem 0.75rem 0.7rem;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .line {
    display: block;
    height: 0.8rem;
    width: 85%;
    border-radius: 4px;
  }

  .line.short {
    width: 55%;
    height: 0.65rem;
  }

  .shimmer {
    background:
      linear-gradient(90deg, transparent, rgba(233, 228, 219, 0.08), transparent),
      var(--color-placeholder);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .shimmer {
      animation: none;
    }
  }

  @keyframes shimmer {
    100% {
      background-position: -200% 0;
    }
  }

  @media (max-width: 600px) {
    .skeleton-card {
      border-radius: 8px;
    }
  }
</style>
