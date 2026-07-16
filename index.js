document.addEventListener("DOMContentLoaded", () => {
  const button = document.createElement("button");
  button.textContent = "Confirmar";
  button.type = "button";

  button.addEventListener("click", () => {
    const confirmed = window.confirm("Você deseja confirmar?");
    if (confirmed) {
      console.log("Ação confirmada");
      button.textContent = "Confirmado";
      button.disabled = true;
    } else {
      console.log("Ação cancelada");
    }
  });

  document.body.appendChild(button);
});
