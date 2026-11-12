/*
  TOUR ACONCAGUA · CLUB DE TENIS SAN FELIPE 2026
  ------------------------------------------------
  Archivo de datos. Para actualizar el campeonato solo se edita este archivo.

  draw   : jugadores de la PRIMERA ronda, en orden de arriba hacia abajo ("BYE" = pase libre).
           En dobles, la pareja va como "Nombre 1 / Nombre 2".
           Las rondas siguientes se calculan solas a partir de los resultados.
  res    : resultados. Clave "ronda-partido" (ambos desde 0).
           Valor [ganador, "marcador"] -> ganador 1 = jugador de arriba, 2 = jugador de abajo.
           El marcador va desde el punto de vista del ganador: "6-3 4-6 10-7", "W/O", "1-0 ret."
  fecha  : programación. "AAAA-MM-DD HH:MM" o "semana" (fecha por confirmar).
  nota   : comentario opcional por partido.
*/
window.TORNEO = {
  nombre: "Tour Aconcagua",
  sede: "Club de Tenis San Felipe 2026",
  actualizado: "2026-11-12",
  categorias: [
    {
      id: "honor", nombre: "Honor", corto: "Honor", inscritos: 9,
      draw: [
        "Patricio Cataldo (OTRO)", "BYE",
        "Rodrigo Ramírez (CTA)", "Adolfo Pérez (CVA)",
        "Osvaldo Maldonado (OTRO)", "BYE",
        "Carlos Marinetti (CTSF)", "BYE",
        "Luis Moreno (CTSF)", "BYE",
        "Ignacio Arribas (CVA)", "BYE",
        "Vicente Triviño (CTSE)", "BYE",
        "Mauricio Sabaj (CTSF)", "BYE"
      ],
      res: {
        "0-1": [2, "6-3 6-4"],
        "1-0": [1, "6-2 6-4"],
        "1-1": [2, "6-2 6-0"],
        "1-3": [2, "W/O"]
      },
      fecha: {
        "1-2": "semana",
        "2-0": "2026-11-15 10:30", "2-1": "2026-11-15 10:30",
        "3-0": "2026-11-21 10:30"
      }
    },
    {
      id: "1ra", nombre: "Primera", corto: "1ª", inscritos: 15,
      draw: [
        "Osvaldo Maldonado (OTRO)", "BYE",
        "José Sánchez (CTC)", "Rodrigo Ramírez (CTA)",
        "Miguel Bórquez (CVA)", "Cristian Mier (CTSF)",
        "Gonzalo Astorga (CVA)", "Néstor Muñoz (CTA)",
        "Joaquín Gallardo (CTSF)", "Pablo Oyarzún (CVA)",
        "Juan Ahumada (CTC)", "Javier Zenteno (CTA)",
        "Rafael Mancilla (CTSF)", "Sergio Mejías (CVA)",
        "Hernán Astudillo (CVA)", "Miqueas Salinas (CTA)"
      ],
      res: {
        "0-1": [2, "6-3 6-3"],
        "0-2": [2, "6-3 6-2"],
        "0-3": [2, "W/O"],
        "0-4": [2, "W/O"],
        "0-5": [1, "W/O"],
        "0-6": [2, "6-1 7-5"],
        "0-7": [1, "6-4 6-3"],
        "1-0": [2, "6-2 6-3"],
        "1-1": [1, "6-3 6-0"],
        "1-2": [1, "6-3 6-7 10-8"],
        "1-3": [2, "6-2 6-4"]
      },
      fecha: {
        "2-0": "2026-11-15 09:00", "2-1": "2026-11-14 10:30",
        "3-0": "2026-11-21 09:00"
      }
    },
    {
      id: "2da", nombre: "Segunda", corto: "2ª", inscritos: 20,
      draw: [
        "Matías Fernández (CTSF)", "BYE",
        "Gonzalo Ibaceta (CTA)", "Rodrigo Silva (CTA)",
        "Carlos Otárola (CTC)", "BYE",
        "Jorge Contreras (CTC)", "BYE",
        "Marcelo Zuleta (CTSF)", "BYE",
        "Eduardo Tapia (CVA)", "Heriberto Valdés (CTSF)",
        "Diego Barrera (CTC)", "BYE",
        "Álvaro Herrera (CVA)", "BYE",
        "Rubén Meneses (CTSF)", "BYE",
        "Eleazar Herrera (CVA)", "Francisco Córdova (CTC)",
        "Hugo Bórquez (CTSF)", "BYE",
        "Michael Cortés (CVA)", "BYE",
        "Rodrigo Bórquez (CTSF)", "BYE",
        "Carlos Vergara (CVA)", "Carlos Castro (CTSF)",
        "Miguel Valle (CTC)", "BYE",
        "Felipe Machuca (CVA)", "BYE"
      ],
      res: {
        "0-1": [2, "6-1 6-2"],
        "0-5": [1, "6-3 6-3"],
        "0-9": [2, "6-2 6-2"],
        "0-13": [1, "6-3 6-2"],
        "1-0": [1, "W/O"],
        "1-1": [2, "7-5 4-6 10-7"],
        "1-2": [2, "W/O"],
        "1-3": [2, "6-2 6-3"],
        "1-4": [2, "7-6 6-0"],
        "1-5": [2, "7-6 6-2"],
        "1-6": [1, "7-5 4-6 12-10"],
        "1-7": [1, "6-1 6-2"],
        "2-0": [2, "6-1 2-6 12-10"]
      },
      fecha: {
        "2-1": "2026-11-14 09:00", "2-2": "2026-11-14 09:00", "2-3": "2026-11-14 10:30",
        "3-0": "2026-11-15 09:00", "3-1": "2026-11-15 09:00",
        "4-0": "2026-11-21 09:00"
      },
      nota: { "2-3": "Miguel Valle no puede el sábado" }
    },
    {
      id: "3ra", nombre: "Tercera", corto: "3ª", inscritos: 35,
      draw: [
        "Carlos Muñoz (CTA)", "BYE",
        "Nuncio Cabbada (CTSF)", "Paulo Villarroel (CVA)",
        "Gabriel Quiroz (CVA)", "BYE",
        "Heriberto Valdés (CTSF)", "BYE",
        "Claudio Sepúlveda (CTC)", "BYE",
        "Matilde Mardini (CTSF)", "BYE",
        "Luis Vargas (CTC)", "BYE",
        "Alberto Marín (CVA)", "BYE",
        "Francisco Henríquez (CTA)", "BYE",
        "Paolo Culaciatti (CVA)", "BYE",
        "Eduardo Lillo (CVA)", "BYE",
        "Pablo Zamora (CTSF)", "BYE",
        "Emilio Sáez (CTA)", "BYE",
        "Cristopher Yévenes (CVA)", "BYE",
        "Aldo Craviolatti (CVA)", "BYE",
        "Hugo Bórquez (CTSF)", "BYE",
        "Ivo Herrera (CTA)", "BYE",
        "Cristian Miranda (OTRO)", "Jefrain Montana (CTSF)",
        "Jaime de la Fuente (CVA)", "BYE",
        "Héctor Pérez (CTSF)", "BYE",
        "Diego Gómez (CTC)", "BYE",
        "Moisés Vega (CTSF)", "BYE",
        "Juan Urtubia (CTC)", "BYE",
        "Sebastián Guarda (CVA)", "BYE",
        "José Camus (CTA)", "BYE",
        "Fernando Poblete (OTRO)", "Fernando Lobos (CTSF)",
        "Daniel Fernández (CTSF)", "BYE",
        "Carlos Castro (CTSF)", "BYE",
        "Jorge Contreras (CTC)", "BYE",
        "Matías Fernández (CTSF)", "BYE",
        "Manuel Zaldívar (CTSF)", "BYE",
        "Facundo Dimarco (CVA)", "BYE"
      ],
      res: {
        "0-1": [1, "6-3 1-6 11-9"],
        "0-17": [1, "2-6 7-5 10-6"],
        "0-25": [1, "6-0 6-1"],
        "1-0": [1, "6-3 3-6 11-9"],
        "1-1": [1, "6-2 6-2"],
        "1-2": [1, "4-6 7-5 10-5"],
        "1-3": [2, "W/O"],
        "1-4": [2, "6-3 7-5"],
        "1-5": [1, "1-0 ret."],
        "1-6": [2, "W/O"],
        "1-7": [1, "6-1 7-5"],
        "1-8": [1, "6-2 6-3"],
        "1-9": [2, "6-4 7-5"],
        "1-10": [1, "3-6 6-2 12-10"],
        "1-11": [2, "6-7 6-3 10-5"],
        "1-12": [2, "6-2 6-7 10-7"],
        "1-13": [2, "4-6 6-2 10-5"],
        "1-14": [2, "W/O"],
        "1-15": [1, "W/O"],
        "2-0": [2, "6-2 6-2"],
        "2-1": [1, "6-2 6-4"],
        "2-2": [2, "5-1 ret."],
        "2-3": [2, "6-2 6-1"],
        "2-4": [2, "6-1 3-6 12-10"],
        "2-5": [1, "6-4 6-4"],
        "2-6": [2, "6-3 2-6 12-10"],
        "2-7": [1, "4-6 6-2 10-7"],
        "3-0": [1, "3-6 6-1 10-7"]
      },
      fecha: {
        "3-1": "2026-11-14 09:00", "3-2": "2026-11-13 18:00", "3-3": "2026-11-11 18:00",
        "4-0": "2026-11-15 09:00", "4-1": "2026-11-15 09:00",
        "5-0": "2026-11-21 09:00"
      }
    },
    {
      id: "4ta", nombre: "Cuarta", corto: "4ª", inscritos: 25,
      draw: [
        "Matilde Mardini (CTSF)", "BYE",
        "Felipe Dimarco (CVA)", "José Luis Vallejo (CTSF)",
        "Ignacio Castillo (CVA)", "Manuel Zaldívar (CTSF)",
        "Matías Valenzuela (CTA)", "Guillermo Tapia (OTRO)",
        "Félix Herrera (CVA)", "BYE",
        "Sebastián Salinas (CTA)", "Alejandro Riquelme (CTSE)",
        "Marco Sandoval (CVA)", "BYE",
        "Jesús Hernández (CTA)", "Pía Llantén (CTSE)",
        "Mateo Sepúlveda (CTC)", "BYE",
        "Francisco Ferrand (CTA)", "Gonzalo Fernández (CTSF)",
        "Carlos Rojas (CVA)", "BYE",
        "César Arellano (CTA)", "Adrián Puentes (CTSF)",
        "José Huerta (CTC)", "BYE",
        "Emilio Sáez (CTA)", "Ronny Maldini (CTC)",
        "Fernando Lobos (CTSF)", "BYE",
        "Francisco Fuentes (CTA)", "Óscar Puebla (CTSF)"
      ],
      res: {
        "0-1": [2, "W/O"],
        "0-2": [1, "6-3 6-1"],
        "0-3": [1, "6-1 6-3"],
        "0-5": [2, "7-5 7-5"],
        "0-7": [1, "7-5 5-7 10-4"],
        "0-9": [1, "6-2 6-2"],
        "0-11": [2, "6-0 6-2"],
        "0-13": [2, "6-3 6-1"],
        "0-15": [2, "4-6 7-6 10-7"],
        "1-0": [1, "W/O"],
        "1-1": [1, "6-1 6-1"],
        "1-2": [1, ""],
        "1-3": [2, "6-3 0-6 11-9"],
        "1-4": [2, "6-2 6-3"],
        "1-5": [2, "W/O"],
        "1-6": [2, "W/O"],
        "1-7": [2, "6-3 6-3"],
        "2-0": [2, "6-3 6-2"],
        "2-1": [2, "6-4 6-1"],
        "2-2": [2, "W/O"],
        "2-3": [1, "6-1 6-1"]
      },
      fecha: {
        "3-0": "2026-11-14 10:30", "3-1": "2026-11-14 10:30",
        "4-0": "2026-11-21 09:00"
      }
    },
    {
      id: "5ta", nombre: "Quinta", corto: "5ª", inscritos: 7,
      draw: [
        "Andrés Salinas (CVA)", "BYE",
        "Pablo Ramos (OTRO)", "Felipe Ponce (OTRO)",
        "Alex Adasme (CTA)", "Felipe Olfos (OTRO)",
        "Sadkyel Ponce (OTRO)", "Diego Bastías (CTSF)"
      ],
      res: {
        "0-1": [1, "7-5 6-1"],
        "0-2": [2, "6-4 7-5"],
        "0-3": [2, "4-6 6-4 10-6"],
        "1-0": [1, "6-4 6-1"],
        "1-1": [1, "6-1 6-0"]
      },
      fecha: { "2-0": "2026-11-21 09:00" }
    },
    {
      id: "damas", nombre: "Damas", corto: "Damas", inscritos: 7,
      draw: [
        "Ana Llantén (CTSE)", "BYE",
        "Antonia Parada (CTSF)", "Isidora Gacitúa (CTSE)",
        "Danika Mandakovic (CTSF)", "Luciana Mardini (CTSF)",
        "Paula Romo (CTSF)", "Cecilia Sánchez (CTA)"
      ],
      res: {
        "0-1": [2, "6-3 6-1"],
        "0-2": [2, "6-3 6-4"],
        "0-3": [2, "6-1 6-4"]
      },
      fecha: {
        "1-0": "2026-11-14 09:00", "1-1": "2026-11-15 10:30",
        "2-0": "2026-11-21 09:00"
      }
    },
    {
      id: "dobles-b", nombre: "Dobles B", corto: "Dobles B", inscritos: 6, unidad: "parejas",
      draw: [
        "Alejandro Zenteno / Matías V.", "BYE",
        "Octavio Malebrán / Aníbal Díaz", "Felipe Dimarco / Facundo Dimarco",
        "Daniel Fernández / Michael Cortés", "Félix Herrera / Félix Herrera",
        "BYE", "Jefrain Montana / Rubén Meneses"
      ],
      res: {
        "0-1": [2, "6-2 6-2"]
      },
      fecha: {
        "0-2": "2026-11-14 18:00",
        "1-0": "2026-11-14 18:00", "1-1": "2026-11-15 12:00",
        "2-0": "2026-11-21 10:30"
      }
    },
    {
      id: "mixto", nombre: "Dobles Mixto", corto: "Mixto", inscritos: 7, unidad: "parejas",
      draw: [
        "Camila Moreno / Luis Fredes", "BYE",
        "Pía Llantén / Bruno Gacitúa", "Paula Romo / Heriberto Valdés",
        "Rosario Manzur / Danilo Cerda", "Franca Mardini / Darío Montenegro",
        "Ana Llantén / Facundo Gacitúa", "Luciana Mardini / Javier Leiva"
      ],
      res: {
        "0-1": [2, "6-1 6-2"],
        "0-2": [2, "7-5 6-1"]
      },
      fecha: {
        "0-3": "2026-11-15 17:00",
        "1-0": "2026-11-14 19:00", "1-1": "semana",
        "2-0": "2026-11-21 10:30"
      }
    }
  ]
};
