<script>
  // Jauge de robustesse + liste des règles, sous le champ « nouveau mot de passe »
  let { check, listId } = $props();
</script>

<div class="strength-bar">
  <div class="strength-track">
    <div
      class="strength-fill {check.level.className}"
      style="width:{check.score * 25}%"
    ></div>
  </div>
  <span class="strength-label {check.level.className}">{check.level.label}</span>
</div>
<ul class="pwd-rules" id={listId}>
  {#each check.rules as rule (rule.key)}
    <li class:ok={rule.ok}>
      <span aria-hidden="true">{rule.ok ? "✓" : "○"}</span>
      {rule.label}
      <span class="sr-only">{rule.ok ? "(respecté)" : "(manquant)"}</span>
    </li>
  {/each}
</ul>
