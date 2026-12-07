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
      id: "bs-u14", nombre: "BS U14 Varones", corto: "BS U14", inscritos: 32, unidad: "jugadores",
      draw: [
        "S. Montero Schulz [1] (CHI)", "Arnaud Conrads (BEL)",
        "D. Demetrio Cuevas Salinas (CHI)", "Juan Francisco Rodero (CHI)",
        "Bruno Gacitúa (CHI)", "Agustín Fenoy (ARG)",
        "Joaquín Maldonado (CHI)", "Facundo Cornejo [6] (CHI)",
        "Alonso Moya [4] (CHI)", "Bruno Graboloza (CHI)",
        "Pedro Rolf Villagrán Díaz (CHI)", "Ignacio Bravo (CHI)",
        "Diego Valiente Henríquez (CHI)", "P. Pereira Zapata (CHI)",
        "Pedro Fox Assumpção (BRA)", "Sebastián Maass [8] (CHI)",
        "A. Aguilera Guerrero [5] (CHI)", "Facundo Dimarco (CHI)",
        "Federico Paredes Brandt (CHI)", "Alonso Barrientos (CHI)",
        "N. Bravo Parra (CHI)", "Juan Andrews (CHI)",
        "B. Araya Calbiague (CHI)", "G. Humberg [3] (BRA)",
        "T. Arancibia Parodi [7] (CHI)", "Fabrizio Poggioli (VEN)",
        "Borja Fuentes Pizarro (CHI)", "Santiago Araya Pérez (CHI)",
        "J. Herrera Bozo (CHI)", "Bruno Leone (CHI)",
        "Julián Ramírez (CHI)", "León Velasco [2] (CHI)"
      ],
      res: {},
      fecha: {
        "0-0": "2026-12-07",
        "0-1": "2026-12-07",
        "0-2": "2026-12-07",
        "0-3": "2026-12-07",
        "0-4": "2026-12-07",
        "0-5": "2026-12-07",
        "0-6": "2026-12-07",
        "0-7": "2026-12-07",
        "0-8": "2026-12-07",
        "0-9": "2026-12-07",
        "0-10": "2026-12-07",
        "0-11": "2026-12-07",
        "0-12": "2026-12-07",
        "0-13": "2026-12-07",
        "0-14": "2026-12-07",
        "0-15": "2026-12-07"
      },
      cancha: {
        "0-0": "Cancha 1 · partido 1",
        "0-1": "Cancha 1 · partido 2",
        "0-2": "Cancha 1 · partido 3",
        "0-3": "Cancha 1 · partido 4",
        "0-4": "Cancha 1 · partido 5",
        "0-5": "Cancha 1 · partido 6",
        "0-6": "Cancha 1 · partido 7",
        "0-7": "Cancha 1 · partido 8",
        "0-8": "Cancha 2 · partido 1",
        "0-9": "Cancha 2 · partido 2",
        "0-10": "Cancha 2 · partido 3",
        "0-11": "Cancha 2 · partido 4",
        "0-12": "Cancha 2 · partido 5",
        "0-13": "Cancha 2 · partido 6",
        "0-14": "Cancha 2 · partido 7",
        "0-15": "Cancha 2 · partido 8"
      }
    },
    {
      id: "bs-u16", nombre: "BS U16 Varones", corto: "BS U16", inscritos: 32, unidad: "jugadores",
      draw: [
        "Tomás Aliaga [1] (CHI)", "Aykon Gutiérrez Adasme (BRA)",
        "M. Almarza Arecheta (CHI)", "Lucky Loser 3",
        "Juan Ignacio Valle Girotti (ARG)", "Agustín Vergara (CHI)",
        "Lucky Loser 8", "A. Ríos Fuentes [6] (CHI)",
        "E. Chesta Contreras [3] (CHI)", "Lucky Loser 1",
        "Tomás Bravo (CHI)", "Lautaro Fenoy (ARG)",
        "Lucky Loser 2", "Agustín Cerda (CHI)",
        "G. Norambuena Álvarez (CHI)", "Lucas Andrade [7] (BRA)",
        "C. Ramos Hernández [5] (CHI)", "S. Seixas Maia Sommer (BRA)",
        "F. Vidal Sepúlveda (CHI)", "Joaquín Lloret (ARG)",
        "R. Mulet Ignacio Varas (CHI)", "Lucky Loser 7",
        "Lucky Loser 5", "G. Easton Rabi [4] (CHI)",
        "B. Quiroga Massarente [8] (ARG)", "Mateo Stark (CHI)",
        "Sergio Arancibia (CHI)", "Lucky Loser 4",
        "Lucky Loser 6", "F. Berna Eduardo Cortés (CHI)",
        "B. Sarzedas Colombo (BRA)", "I. Sergio Manniello González [2] (CHI)"
      ],
      res: {},
      fecha: {
        "0-0": "2026-12-07",
        "0-1": "2026-12-07",
        "0-2": "2026-12-07",
        "0-3": "2026-12-07",
        "0-4": "2026-12-07",
        "0-5": "2026-12-07",
        "0-6": "2026-12-07",
        "0-7": "2026-12-07",
        "0-8": "2026-12-07",
        "0-9": "2026-12-07",
        "0-10": "2026-12-07",
        "0-11": "2026-12-07",
        "0-12": "2026-12-07",
        "0-13": "2026-12-07",
        "0-14": "2026-12-07",
        "0-15": "2026-12-07"
      },
      cancha: {
        "0-0": "Cancha 3 · partido 8",
        "0-1": "Cancha 4 · partido 1",
        "0-2": "Cancha 4 · partido 2",
        "0-3": "Cancha 4 · partido 3",
        "0-4": "Cancha 4 · partido 4",
        "0-5": "Cancha 3 · partido 7",
        "0-6": "Cancha 3 · partido 6",
        "0-7": "Cancha 3 · partido 5",
        "0-8": "Cancha 3 · partido 4",
        "0-9": "Cancha 3 · partido 3",
        "0-10": "Cancha 3 · partido 2",
        "0-11": "Cancha 3 · partido 1",
        "0-12": "Cancha 4 · partido 5",
        "0-13": "Cancha 4 · partido 6",
        "0-14": "Cancha 4 · partido 7",
        "0-15": "Cancha 4 · partido 8"
      }
    },
    {
      id: "gs-u14", nombre: "GS U14 Damas", corto: "GS U14", inscritos: 14, unidad: "jugadoras",
      draw: [
        "A. González Contreras [1] (CHI)", "BYE",
        "Constanza Belén Elías Jano (CHI)", "Violetta Nina Torini (ARG)",
        "Luz Zurbriggen [4] (ARG)", "Josefa Bello (CHI)",
        "Victoria Oñate (CHI)", "Veronika Marchuk (UKR)",
        "Maialen Mahani Iturra Estay (CHI)", "Olivia Barrientos (ARG)",
        "Josefina Gutiérrez Castro (CHI)", "Francis Olmos Preuss [3] (CHI)",
        "Violeta Breccia (ARG)", "Fiorenza Manniello González (CHI)",
        "BYE", "L. Kamisato Landerer [2] (CHI)"
      ],
      res: {},
      fecha: {
        "0-1": "2026-12-07",
        "0-2": "2026-12-07",
        "0-3": "2026-12-07",
        "0-4": "2026-12-07",
        "0-5": "2026-12-07",
        "0-6": "2026-12-07"
      },
      cancha: {
        "0-1": "Cancha 5 · partido 1",
        "0-2": "Cancha 5 · partido 2",
        "0-3": "Cancha 5 · partido 3",
        "0-4": "Cancha 5 · partido 4",
        "0-5": "Cancha 5 · partido 5",
        "0-6": "Cancha 5 · partido 6"
      }
    },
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
      fecha: {
        "0-1": "2026-12-07",
        "0-4": "2026-12-07",
        "0-6": "2026-12-07"
      },
      cancha: {
        "0-1": "Cancha 5 · partido 7",
        "0-4": "Cancha 5 · partido 8",
        "0-6": "Cancha 6 · partido 1"
      }
    }
  ]
};
