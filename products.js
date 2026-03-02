document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".bot-block").forEach(bot => {

    const product = bot.dataset.product;
    const select = bot.querySelector(".license-select");
    const button = bot.querySelector(".buy-btn");

    if (!product || !select || !button) return;

    const updateLink = () => {
      button.href = `checkout.html?product=${product}&license=${select.value}`;
    };

    // Inicializa con el valor por defecto
    updateLink();

    // Actualiza cuando cambia el select
    select.addEventListener("change", updateLink);

  });

});
