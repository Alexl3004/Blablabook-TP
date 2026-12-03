<script>
  import { api } from "$lib/service/api.service";
  import PasswordInput from "./PasswordInput.svelte";

  let { notify } = $props();

  const CONFIRM_WORD = "SUPPRIMER";

  let showModal = $state(false);
  let password = $state("");
  let confirmText = $state("");
  let deleting = $state(false);

  function openModal() {
    password = "";
    confirmText = "";
    showModal = true;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    showModal = false;
    password = "";
    confirmText = "";
    document.body.style.overflow = "";
  }

  async function handleDelete(e) {
    e.preventDefault();
    if (!password) return notify("Veuillez saisir votre mot de passe", "error");
    if (confirmText !== CONFIRM_WORD)
      return notify(`Tapez exactement "${CONFIRM_WORD}" pour confirmer`, "error");
    try {
      deleting = true;
      await api.deleteAccount({ password });
      localStorage.removeItem("token");
      window.location.href = "/";
    } catch (err) {
      closeModal();
      notify(
        err.status === 401
          ? "Mot de passe incorrect."
          : err.message || "Erreur lors de la suppression",
        "error",
      );
    } finally {
      deleting = false;
    }
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) closeModal();
  }

  function handleKeydown(e) {
    if (e.key === "Escape" && showModal) closeModal();
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div
  class="section section-danger fade-in"
  style="animation-delay:0.25s"
  aria-labelledby="delete-title"
  role="region"
>
  <h3 id="delete-title">Supprimer mon compte</h3>
  <p class="delete-warning">
    Cette action est <strong>irréversible</strong>. Toutes vos données seront
    définitivement supprimées.
  </p>
  <button class="btn-danger" onclick={openModal}>Supprimer mon compte</button>
</div>

{#if showModal}
  <div
    class="modal-overlay"
    onclick={handleOverlayClick}
    onkeydown={handleKeydown}
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    tabindex="-1"
  >
    <div class="modal">
      <div class="modal-header">
        <h3 id="modal-title">Supprimer mon compte</h3>
        <button class="modal-close" onclick={closeModal} aria-label="Fermer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <div class="modal-body">
        <p class="modal-warning">
          Vous êtes sur le point de <strong>supprimer définitivement</strong> votre
          compte et toutes vos données. Cette action ne peut pas être annulée.
        </p>
        <form onsubmit={handleDelete} novalidate>
          <div class="field">
            <label for="deletePassword"
              >Votre mot de passe <span class="required" aria-hidden="true">*</span></label
            >
            <PasswordInput
              id="deletePassword"
              bind:value={password}
              placeholder="Confirmez avec votre mot de passe"
              required
            />
          </div>
          <div class="field">
            <label for="deleteConfirm"
              >Tapez <strong>{CONFIRM_WORD}</strong> pour confirmer
              <span class="required" aria-hidden="true">*</span></label
            >
            <input
              id="deleteConfirm"
              type="text"
              bind:value={confirmText}
              placeholder={CONFIRM_WORD}
              autocomplete="off"
              aria-required="true"
            />
          </div>
          <div class="modal-actions">
            <button
              type="submit"
              class="btn-danger"
              disabled={deleting || confirmText !== CONFIRM_WORD || !password}
            >
              {#if deleting}<span class="spinner-sm" aria-hidden="true"></span> Suppression…{:else}Confirmer
                la suppression{/if}
            </button>
            <button type="button" class="btn-cancel-soft" onclick={closeModal}
              >Annuler</button
            >
          </div>
        </form>
      </div>
    </div>
  </div>
{/if}
