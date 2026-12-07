/*
  ATV II · CLUB DE TENIS SAN FELIPE · 5 al 12 dic 2026
  ------------------------------------------------------
  Mismo formato que la web del Tour Aconcagua:
  draw   : jugadores de la primera ronda, de arriba hacia abajo ("BYE" = pase libre). El país va entre paréntesis.
  res    : "ronda-partido": [ganador (1 arriba / 2 abajo), "marcador"]
  fecha  : "AAAA-MM-DD HH:MM", o solo "AAAA-MM-DD" si la planilla no trae hora
  cancha : texto libre con cancha y orden de juego, p. ej. "Cancha 5 · partido 7"
*/
window.TORNEO = {
  nombre: "ATV II",
  sede: "Club de Tenis San Felipe",
  actualizado: "2026-12-06",
  local: null,
  categorias: [
    {
      id: "gs-u16", nombre: "GS U16 Damas", corto: "GS U16", inscritos: 11, unidad: "jugadoras",
      draw: [
        "T. Gutiérrez Monroy [1] (CHI)", "BYE",
        "Renata Herrera (CHI)", "Miranda Petrina (ARG)",
        "J. Aravena Cavagnola [4] (CHI)", "BYE",
        "Beatriz Belisario (BRA)", "BYE",
        "E. Mardones González (CHI)", "M. Almada Lavenere (BRA)",
        "BYE", "C. Maldonado Vera [3] (CHI)",
        "Valentina Ribeiro (BRA)", "Isabella Orlandi (CHI)",
        "BYE", "Irina Galmarini [2] (ARG)"
      ],
      res: {},
      fecha: { "0-1": "2026-12-07", "0-4": "2026-12-07", "0-6": "2026-12-07" },
      cancha: { "0-1": "Cancha 5 · partido 7", "0-4": "Cancha 5 · partido 8", "0-6": "Cancha 6 · partido 1" }
    }
  ]
};
