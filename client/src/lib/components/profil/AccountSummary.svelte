<script>
  import { api } from "$lib/service/api.service";
  import { EMAIL_REGEX } from "$lib/utils/password.js";
  import PasswordInput from "./PasswordInput.svelte";

  // notify(texte, "success" | "error") : affiche le message global de la page
  let { user = $bindable(), notify } = $props();

  // ── Pseudo ──
  let editingName = $state(false);
  let newName = $state("");
  let savingName = $state(false);

  // ── Email ──
  let editingEmail = $state(false);
  let newEmail = $state("");
  let confirmEmail = $state("");
  let emailPassword = $state("");
  let emailTouched = $state(false);
  let confirmEmailTouched = $state(false);
  let savingEmail = $state(false);

  let emailValid = $derived(EMAIL_REGEX.test(newEmail));
  let emailsMatch = $derived(
    newEmail === confirmEmail && confirmEmail.length > 0,
  );

  function formatDate(raw) {
    if (!raw) return "-";
    const d = new Date(raw);
    return isNaN(d.getTime())
      ? "-"
      : d.toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        });
  }

  function startEditName() {
    newName = user.name;
    editingName = true;
  }

  function cancelEditName() {
    editingName = false;
    newName = "";
  }

  function startEditEmail() {
    newEmail = "";
    confirmEmail = "";
    emailPassword = "";
    emailTouched = false;
    confirmEmailTouched = false;
    editingEmail = true;
  }

  function cancelEditEmail() {
    editingEmail = false;
    newEmail = "";
    confirmEmail = "";
    emailPassword = "";
  }

  async function handleUpdateName(e) {
    e.preventDefault();
    if (!newName.trim()) return notify("Veuillez saisir un nom", "error");
    try {
      savingName = true;
      await api.updateProfile({ name: newName.trim() });
      user.name = newName.trim();
      editingName = false;
      newName = "";
      notify("Nom mis à jour avec succès", "success");
    } catch (err) {
      notify(err.message || "Erreur lors de la mise à jour", "error");
    } finally {
      savingName = false;
    }
  }

  async function handleUpdateEmail(e) {
    e.preventDefault();
    emailTouched = true;
    confirmEmailTouched = true;
    if (!newEmail || !confirmEmail)
      return notify("Veuillez remplir tous les champs", "error");
    if (!emailValid) return notify("Format d'email invalide", "error");
    if (!emailsMatch) return notify("Les emails ne correspondent pas", "error");
    if (newEmail === user.email)
      return notify("Ce nouvel email est identique à l'actuel", "error");
    if (!emailPassword)
      return notify("Mot de passe requis pour modifier l'email", "error");
    try {
      savingEmail = true;
      await api.updateProfile({ email: newEmail, currentPassword: emailPassword });
      user.email = newEmail;
      cancelEditEmail();
      notify("Email mis à jour avec succès", "success");
    } catch (err) {
      notify(err.message || "Erreur lors de la mise à jour", "error");
    } finally {
      savingEmail = false;
    }
  }
</script>

<div
  class="section fade-in"
  style="animation-delay:0.05s"
  aria-labelledby="recap-title"
  role="region"
>
  <h3 id="recap-title">Récapitulatif du compte</h3>

  <div class="info-row">
    <span class="label">Pseudo</span>
    {#if editingName}
      <form class="inline-form" onsubmit={handleUpdateName}>
        <input
          type="text"
          bind:value={newName}
          placeholder="Votre pseudo"
          autocomplete="nickname"
          aria-label="Nouveau pseudo"
        />
        <div class="inline-actions">
          <button type="submit" class="btn-validate" disabled={savingName}>
            {#if savingName}<span class="spinner-sm" aria-hidden="true"
              ></span>{:else}Valider{/if}
          </button>
          <button type="button" class="btn-cancel-soft" onclick={cancelEditName}
            >Annuler</button
          >
        </div>
      </form>
    {:else}
      <div class="value-row">
        <span class="value">{user.name}</span>
        <button
          class="btn-edit"
          onclick={startEditName}
          aria-label="Modifier le pseudo">Modifier</button
        >
      </div>
    {/if}
  </div>

  <div class="info-row">
    <span class="label">Email</span>
    {#if editingEmail}
      <form class="inline-form email-form" onsubmit={handleUpdateEmail}>
        <div class="inline-fields">
          <div
            class="field"
            class:has-error={emailTouched && newEmail && !emailValid}
            class:has-success={emailTouched && emailValid}
          >
            <input
              type="email"
              bind:value={newEmail}
              onblur={() => (emailTouched = true)}
              placeholder="Nouvel email"
              autocomplete="email"
              aria-label="Nouvel email"
              aria-invalid={emailTouched && !!newEmail && !emailValid}
            />
            {#if emailTouched && newEmail}
              <span class="field-icon {emailValid ? 'ok' : 'ko'}" aria-hidden="true"
                >{emailValid ? "✓" : "✕"}</span
              >
            {/if}
            {#if emailTouched && newEmail && !emailValid}
              <span class="error-msg" role="alert">Format invalide</span>
            {/if}
          </div>
          <div
            class="field"
            class:has-error={confirmEmailTouched && confirmEmail && !emailsMatch}
            class:has-success={confirmEmailTouched && emailsMatch}
          >
            <input
              type="email"
              bind:value={confirmEmail}
              onblur={() => (confirmEmailTouched = true)}
              placeholder="Confirmer l'email"
              autocomplete="off"
              aria-label="Confirmer l'email"
              aria-invalid={confirmEmailTouched && !!confirmEmail && !emailsMatch}
            />
            {#if confirmEmailTouched && confirmEmail}
              <span class="field-icon {emailsMatch ? 'ok' : 'ko'}" aria-hidden="true"
                >{emailsMatch ? "✓" : "✕"}</span
              >
            {/if}
            {#if confirmEmailTouched && confirmEmail && !emailsMatch}
              <span class="error-msg" role="alert">Les emails sont différents</span>
            {/if}
          </div>
        </div>
        <div class="field password-field">
          <PasswordInput
            bind:value={emailPassword}
            placeholder="Mot de passe actuel"
            ariaLabel="Mot de passe actuel"
          />
        </div>
        <div class="inline-actions">
          <button type="submit" class="btn-validate" disabled={savingEmail}>
            {#if savingEmail}<span class="spinner-sm" aria-hidden="true"
              ></span>{:else}Valider{/if}
          </button>
          <button type="button" class="btn-cancel-soft" onclick={cancelEditEmail}
            >Annuler</button
          >
        </div>
      </form>
    {:else}
      <div class="value-row">
        <span class="value">{user.email}</span>
        <button
          class="btn-edit"
          onclick={startEditEmail}
          aria-label="Modifier l'email">Modifier</button
        >
      </div>
    {/if}
  </div>

  <div class="info-row">
    <span class="label">Membre depuis</span>
    <span class="value">{formatDate(user.created_at)}</span>
  </div>
</div>
