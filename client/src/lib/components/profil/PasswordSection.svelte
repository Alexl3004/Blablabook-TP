<script>
  import { onMount } from "svelte";
  import { api } from "$lib/service/api.service";
  import { checkPassword } from "$lib/utils/password.js";
  import PasswordInput from "./PasswordInput.svelte";
  import PasswordStrength from "./PasswordStrength.svelte";

  let { notify } = $props();

  let currentPassword = $state("");
  let newPassword = $state("");
  let confirmPassword = $state("");
  let newPasswordTouched = $state(false);
  let confirmPasswordTouched = $state(false);
  let saving = $state(false);
  // Le champ « mot de passe actuel » apparaît en différé pour éviter le pré-remplissage automatique du navigateur
  let showCurrentField = $state(false);

  let check = $derived(checkPassword(newPassword));
  let passwordsMatch = $derived(
    newPassword === confirmPassword && confirmPassword.length > 0,
  );

  onMount(() => {
    const timer = setTimeout(() => (showCurrentField = true), 300);
    return () => clearTimeout(timer);
  });

  function getErrorMsg(err) {
    return err.status === 401
      ? "Vérification échouée. Veuillez réessayer."
      : err.message || "Erreur lors de la mise à jour";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    newPasswordTouched = true;
    confirmPasswordTouched = true;
    if (!currentPassword || !newPassword || !confirmPassword)
      return notify("Veuillez remplir tous les champs", "error");
    if (!check.valid)
      return notify(
        "Le mot de passe ne respecte pas les règles requises",
        "error",
      );
    if (!passwordsMatch)
      return notify("Les mots de passe ne correspondent pas", "error");
    try {
      saving = true;
      await api.updateProfile({ password: newPassword, currentPassword });
      currentPassword = "";
      newPassword = "";
      confirmPassword = "";
      newPasswordTouched = false;
      confirmPasswordTouched = false;
      notify("Mot de passe mis à jour avec succès", "success");
    } catch (err) {
      notify(getErrorMsg(err), "error");
    } finally {
      saving = false;
    }
  }
</script>

<div
  class="section fade-in"
  style="animation-delay:0.15s"
  aria-labelledby="pwd-title"
  role="region"
>
  <h3 id="pwd-title">Changer le mot de passe</h3>
  <form onsubmit={handleSubmit} novalidate autocomplete="off">
    <div class="field">
      <label for="currentPassword"
        >Mot de passe actuel <span class="required" aria-hidden="true">*</span></label
      >
      {#if showCurrentField}
        <PasswordInput
          id="currentPassword"
          bind:value={currentPassword}
          placeholder="Votre mot de passe actuel"
          required
        />
      {:else}
        <div class="field-placeholder" aria-hidden="true"></div>
      {/if}
    </div>

    <div
      class="field"
      class:has-error={newPasswordTouched && newPassword && !check.valid}
      class:has-success={newPasswordTouched && check.valid}
    >
      <label for="newPassword"
        >Nouveau mot de passe <span class="required" aria-hidden="true">*</span></label
      >
      <PasswordInput
        id="newPassword"
        bind:value={newPassword}
        oninput={() => (newPasswordTouched = true)}
        placeholder="Nouveau mot de passe"
        autocomplete="new-password"
        ariaDescribedby="pwd-rules-list"
        required
      />
      {#if newPassword}
        <PasswordStrength {check} listId="pwd-rules-list" />
      {/if}
    </div>

    <div
      class="field"
      class:has-error={confirmPasswordTouched && confirmPassword && !passwordsMatch}
      class:has-success={confirmPasswordTouched && passwordsMatch}
    >
      <label for="confirmPassword"
        >Confirmer le mot de passe <span class="required" aria-hidden="true">*</span></label
      >
      <PasswordInput
        id="confirmPassword"
        bind:value={confirmPassword}
        onblur={() => (confirmPasswordTouched = true)}
        placeholder="Répétez le nouveau mot de passe"
        autocomplete="new-password"
        required
      />
      {#if confirmPasswordTouched && confirmPassword && !passwordsMatch}
        <span class="error-msg" role="alert"
          >Les mots de passe ne correspondent pas</span
        >
      {/if}
    </div>

    <button type="submit" disabled={saving} class="btn-primary">
      {#if saving}<span class="spinner-sm" aria-hidden="true"></span> Enregistrement…{:else}Mettre
        à jour le mot de passe{/if}
    </button>
  </form>
</div>
