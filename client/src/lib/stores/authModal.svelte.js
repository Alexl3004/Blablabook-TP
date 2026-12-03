// État partagé de la modale de connexion / inscription (affichée par le Header).
export const authModal = $state({ open: false, mode: "login" });

export function openAuth(mode = "login") {
  authModal.mode = mode;
  authModal.open = true;
}
