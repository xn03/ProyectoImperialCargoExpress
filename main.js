
// Mostrar campos de pago según selección
document.addEventListener("DOMContentLoaded", () => {
  const tipoPagoSelect = document.querySelectorAll("#tipoPago");

  tipoPagoSelect.forEach(select => {
    select.addEventListener("change", (e) => {
      const value = e.target.value;
      const form = e.target.closest("form");
      const pagoTarjeta = form.querySelector("#pagoTarjeta");
      const pagoQR = form.querySelector("#pagoQR");

      if (pagoTarjeta) pagoTarjeta.style.display = (value === "tarjeta") ? "block" : "none";
      if (pagoQR) pagoQR.style.display = (value === "qr") ? "block" : "none";
    });
  });
});

// Rastreo simulado de pedidos
function rastreoSimulado() {
  const codigo = document.getElementById("codigo")?.value.trim();
  const resultado = document.getElementById("resultadoRastreo");
  if (!codigo) {
    resultado.textContent = "⚠️ Ingrese un número de seguimiento válido.";
    return;
  }
  // Mensajes de estado simulados
  const estados = [
    "📦 El paquete ha sido registrado en la oficina.",
    "🚚 El paquete está en tránsito.",
    "🏠 El paquete está en reparto.",
    "✅ El paquete fue entregado."
  ];
  const estado = estados[Math.floor(Math.random() * estados.length)];
  resultado.textContent = `Código ${codigo}: ${estado}`;
}
