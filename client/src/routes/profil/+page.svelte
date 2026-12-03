<script>
  import { onMount } from "svelte";
  import { api } from "$lib/service/api.service";
  import { openAuth } from "$lib/stores/authModal.svelte.js";
  import AccountSummary from "$lib/components/profil/AccountSummary.svelte";
  import PasswordSection from "$lib/components/profil/PasswordSection.svelte";
  import DeleteAccountSection from "$lib/components/profil/DeleteAccountSection.svelte";
  import "$lib/styles/profil.css";

  let user = $state(null);
  let loading = $state(true);
  let notAuthenticated = $state(false);
  let message = $state("");
  let messageType = $state("");
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let messageTimer;

  onMount(loadUserInfo);

  async function loadUserInfo() {
    try {
      loading = true;
      if (!localStorage.getItem("token")) {
        notAuthenticated = true;
        return;
      }
      user = await api.getUserInfo();
    } catch (err) {
      if (err.status === 401) {
        notAuthenticated = true;
      } else {
        notify("Erreur lors du chargement du profil", "error");
      }
    } finally {
      loading = false;
    }
  }

  // Message global partagé par les sections (succès / erreur)
  function notify(text, type) {
    clearTimeout(messageTimer);
    message = text;
    messageType = type;
    messageTimer = setTimeout(() => (message = ""), 4000);
  }
</script>

<svelte:head>
  <title>Mon profil / Blablabook</title>
</svelte:head>

<section class="profil-container" aria-labelledby="profil-title">
  <h2 id="profil-title">Mon profil</h2>

  {#if message}
    <div
      class="message"
      class:success={messageType === "success"}
      class:error={messageType === "error"}
      role={messageType === "error" ? "alert" : "status"}
    >
      {message}
    </div>
  {/if}

  {#if loading}
    <div class="loading" aria-busy="true">
      <span class="spinner" aria-hidden="true"></span>
      Chargement du profil…
    </div>
  {:else if notAuthenticated}
    <div class="not-authenticated">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
        <line x1="18" y1="6" x2="22" y2="10" stroke-width="2" />
        <line x1="22" y1="6" x2="18" y2="10" stroke-width="2" />
      </svg>
      <h3>Accès restreint</h3>
      <p>Vous devez être connecté·e pour accéder à votre profil.</p>
      <button class="btn-primary" onclick={() => openAuth("login")}>
        Se connecter
      </button>
    </div>
  {:else if user}
    <AccountSummary bind:user {notify} />
    <PasswordSection {notify} />
    <DeleteAccountSection {notify} />
  {/if}
</section>
