/* GFX100 II: sampled owner recordings; supplementary unverified manual entries. */
window.GFXData={
  "rows": {
    "size": {
      "id": "size",
      "label": "TAMAÑO IMAGEN",
      "initial": "M 4:3",
      "options": [
        "L 4:3",
        "L 3:2",
        "L 16:9",
        "L 1:1",
        "L 65:24",
        "L 5:4",
        "L 7:6",
        "M 4:3",
        "M 3:2",
        "M 16:9",
        "M 1:1",
        "M 65:24",
        "M 5:4",
        "M 7:6",
        "S 4:3",
        "S 3:2",
        "S 16:9",
        "S 1:1",
        "S 65:24",
        "S 5:4",
        "S 7:6"
      ],
      "rule": "rawonly",
      "description": "Dimensiones y relación de aspecto de JPEG/HEIF. Con MODO FORM. 35 mm activado queda fijado a L 3:2.",
      "source": "video"
    },
    "quality": {
      "id": "quality",
      "label": "CALIDAD IMAGEN",
      "initial": "NORMAL+RAW",
      "options": [
        "SUPER FINE",
        "FINE",
        "NORMAL",
        "SUPER FINE+RAW",
        "FINE+RAW",
        "NORMAL+RAW",
        "RAW"
      ],
      "rule": "",
      "description": "Compresión JPEG/HEIF y archivo RAW.",
      "source": "video"
    },
    "raw": {
      "id": "raw",
      "label": "GRABACIÓN RAW",
      "initial": "",
      "options": [
        "@rawType",
        "@rawBits"
      ],
      "rule": "",
      "description": "Compresión y profundidad del RAW.",
      "source": "video"
    },
    "jpeg": {
      "id": "jpeg",
      "label": "SELECCIONAR JPEG/HEIF",
      "initial": "JPEG",
      "options": [
        "JPEG",
        "HEIF"
      ],
      "rule": "rawonly",
      "description": "Tipo de archivo procesado.",
      "source": "video"
    },
    "film": {
      "id": "film",
      "label": "SIMULAC. PELÍCULA",
      "initial": "PROVIA/ESTÁNDAR",
      "options": [
        "PROVIA/ESTÁNDAR",
        "Velvia/VÍVIDA",
        "ASTIA/BAJO",
        "CLASSIC CHROME",
        "REALA ACE",
        "PRO Neg. Hi",
        "PRO Neg. Std",
        "Neg. CLÁSICO",
        "Neg. NOSTÁLGICO",
        "ETERNA/CINE",
        "ETERNA BLEACH BYPASS",
        "ACROS",
        "ACROS+FILTRO AMARILLO",
        "ACROS+FILTRO ROJO",
        "ACROS+FILTRO VERDE",
        "MONOCROMO",
        "MONOCROMO+FILTRO AMAR.",
        "MONOCROMO+FILTRO ROJO",
        "MONOCROMO+FILTRO VERDE",
        "SEPIA"
      ],
      "rule": "",
      "description": "Reproducción tonal y de color Fujifilm.",
      "source": "video"
    },
    "mono": {
      "id": "mono",
      "label": "COLOR MONOCROMÁTICO",
      "initial": "",
      "options": [
        "@monoWC",
        "@monoMG"
      ],
      "rule": "mono",
      "description": "Tinte cálido/frío y magenta/verde en ACROS o monocromo.",
      "source": "video"
    },
    "grain": {
      "id": "grain",
      "label": "EFECTO GRANULADO",
      "initial": "",
      "options": [
        "@grainStrength",
        "@grainSize"
      ],
      "rule": "",
      "description": "Simula grano de película.",
      "source": "video"
    },
    "chrome": {
      "id": "chrome",
      "label": "EF. COLOR CHROME",
      "initial": "NO",
      "options": [
        "FUERTE",
        "DÉBIL",
        "NO"
      ],
      "rule": "",
      "description": "Profundidad tonal de colores saturados.",
      "source": "video"
    },
    "blue": {
      "id": "blue",
      "label": "COLOR AZUL FX CROMO",
      "initial": "NO",
      "options": [
        "FUERTE",
        "DÉBIL",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de color azul fx cromo. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "skin": {
      "id": "skin",
      "label": "EFECTO PIEL SUAVE",
      "initial": "NO",
      "options": [
        "FUERTE",
        "DÉBIL",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de efecto piel suave. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "dr": {
      "id": "dr",
      "label": "RANGO DINÁMICO",
      "initial": "DR100",
      "options": [
        "AUTO",
        "DR100",
        "DR200",
        "DR400"
      ],
      "rule": "dr",
      "description": "Protege altas luces a cambio de sensibilidad mínima.",
      "source": "video"
    },
    "drPriority": {
      "id": "drPriority",
      "label": "PRIORIDAD RANGO D",
      "initial": "NO",
      "options": [
        "AUTO",
        "FUERTE",
        "DÉBIL",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de prioridad rango d. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "wb": {
      "id": "wb",
      "label": "EQUILIBRIO BLANCO",
      "initial": "AUTO",
      "options": [
        "PRIORIDAD BLANCO",
        "AUTO",
        "PRIORIDAD AMBIENTE",
        "PERSONALIZADO 1",
        "PERSONALIZADO 2",
        "PERSONALIZADO 3",
        "TEMPERATURA COLOR",
        "LUZ DÍA",
        "SOMBRA",
        "FLUORESCENTE 1",
        "FLUORESCENTE 2",
        "FLUORESCENTE 3",
        "INCANDESCENTE",
        "SUBACUÁTICO"
      ],
      "rule": "",
      "description": "Balance de blancos, temperatura y dominante.",
      "source": "video"
    },
    "tone": {
      "id": "tone",
      "label": "CURVA DE TONO",
      "initial": "",
      "options": [
        "@highlight",
        "@shadow"
      ],
      "rule": "dr",
      "description": "Ajusta reflejos y sombras.",
      "source": "video"
    },
    "color": {
      "id": "color",
      "label": "COLOR",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4"
      ],
      "rule": "monoColor",
      "description": "Ajuste de color. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "sharp": {
      "id": "sharp",
      "label": "NITIDEZ",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4"
      ],
      "rule": "",
      "description": "Ajuste de nitidez. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "nr": {
      "id": "nr",
      "label": "REDUCCIÓN RUIDO ISO ALTO",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4"
      ],
      "rule": "",
      "description": "Ajuste de reducción ruido iso alto. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "clarity": {
      "id": "clarity",
      "label": "CLARIDAD",
      "initial": "0",
      "options": [
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5"
      ],
      "rule": "",
      "description": "Contraste local. No disponible con HEIF.",
      "source": "video"
    },
    "longnr": {
      "id": "longnr",
      "label": "RED.RUIDO EXP. LARG.",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de red.ruido exp. larg.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "lmo": {
      "id": "lmo",
      "label": "OPT. MODUL. OBJV.",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "lens",
      "description": "Ajuste de opt. modul. objv.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "space": {
      "id": "space",
      "label": "ESPACIOS COLOR",
      "initial": "Adobe RGB",
      "options": [
        "sRGB",
        "Adobe RGB"
      ],
      "rule": "rawonly",
      "description": "Ajuste de espacios color. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "pixel": {
      "id": "pixel",
      "label": "ASIGNACIÓN DE PÍXELES",
      "initial": "",
      "options": [
        "ACEPTAR",
        "ANULAR"
      ],
      "rule": "",
      "description": "Calibración de píxeles; no se ejecuta sobre un sensor real.",
      "source": "video"
    },
    "custom": {
      "id": "custom",
      "label": "EDIT./GUARD.AJUST.PERS.",
      "initial": "",
      "options": [
        "@custom1",
        "@custom2",
        "@custom3",
        "@custom4",
        "@custom5",
        "@custom6"
      ],
      "rule": "",
      "description": "Ajuste de edit./guard.ajust.pers.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "autoCustom": {
      "id": "autoCustom",
      "label": "AJUSTE PERSONAL DE ACTUALIZACIÓN AUTO.",
      "initial": "ACTIVAR",
      "options": [
        "ACTIVAR",
        "DESACTIVAR"
      ],
      "rule": "",
      "description": "Ajuste de ajuste personal de actualización auto.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "adapter": {
      "id": "adapter",
      "label": "AJUST.ADAPTADOR MONTURA",
      "initial": "",
      "options": [
        "@lens1",
        "@lens2",
        "@lens3",
        "@lens4",
        "@lens5",
        "@lens6",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de ajust.adaptador montura. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "area": {
      "id": "area",
      "label": "ÁREA DE ENFOQUE",
      "initial": "",
      "options": [
        "AJUSTAR"
      ],
      "rule": "",
      "description": "Selecciona área en retícula.",
      "source": "video"
    },
    "afMode": {
      "id": "afMode",
      "label": "MODO AF",
      "initial": "UN SOLO PUNTO",
      "options": [
        "UN SOLO PUNTO",
        "ZONA",
        "AMPLIO/SEGUIMIENTO",
        "TODAS"
      ],
      "rule": "",
      "description": "Ajuste de modo af. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "zone": {
      "id": "zone",
      "label": "CONFIGURACIÓN PERSONALIZADA DE ZONA",
      "initial": "",
      "options": [
        "@zone1",
        "@zone2",
        "@zone3"
      ],
      "rule": "",
      "description": "Ajuste de configuración personalizada de zona. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "allAF": {
      "id": "allAF",
      "label": "MODO AF TODOS LOS AJUSTES",
      "initial": "",
      "options": [
        "@all1",
        "@all2",
        "@all3",
        "@all4"
      ],
      "rule": "",
      "description": "Ajuste de modo af todos los ajustes. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "afc": {
      "id": "afc",
      "label": "AJUSTES PERSONALES AF-C",
      "initial": "1",
      "options": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6"
      ],
      "rule": "",
      "description": "Ajuste de ajustes personales af-c. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "orient": {
      "id": "orient",
      "label": "ALM. MODO AF POR ORIENT.",
      "initial": "SOLO ÁREA ENFOQUE",
      "options": [
        "NO",
        "SOLO ÁREA ENFOQUE",
        "SÍ"
      ],
      "rule": "",
      "description": "Ajuste de alm. modo af por orient.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "point": {
      "id": "point",
      "label": "VISUALIZ. PUNTO AF",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de visualiz. punto af. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "loop": {
      "id": "loop",
      "label": "PUNTO DE ENFOQUE EN BUCLE",
      "initial": "ACTIVAR",
      "options": [
        "ACTIVAR",
        "DESACTIVAR"
      ],
      "rule": "",
      "description": "Ajuste de punto de enfoque en bucle. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "points": {
      "id": "points",
      "label": "N.º DE PUNTOS DE ENFOQUE",
      "initial": "425 PUNTOS (17x25)",
      "options": [
        "117 PUNTOS (9x13)",
        "425 PUNTOS (17x25)"
      ],
      "rule": "",
      "description": "Ajuste de n.º de puntos de enfoque. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "preaf": {
      "id": "preaf",
      "label": "PRE-AF",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de pre-af. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "aflamp": {
      "id": "aflamp",
      "label": "LUZ AUX. AF",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de luz aux. af. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "face": {
      "id": "face",
      "label": "AJ. DETEC. OCULAR/FACIAL",
      "initial": "NO",
      "options": [
        "DETECCIÓN FACIAL ACTIVADA",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de aj. detec. ocular/facial. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "subject": {
      "id": "subject",
      "label": "AJUSTE DE DETECCIÓN DE SUJETO",
      "initial": "NO",
      "options": [
        "ANIMAL",
        "AVE",
        "AUTOMÓVIL",
        "MOTOCICLETA Y BICICLETA",
        "AVIÓN",
        "TREN",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de detección de sujeto. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "afmf": {
      "id": "afmf",
      "label": "AF+MF",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de af+mf. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "mf": {
      "id": "mf",
      "label": "ASIST. MF",
      "initial": "NO",
      "options": [
        "DIVISIÓN IMAGEN DIGITAL",
        "MICROPRISMA DIGITAL",
        "RESALTE ASIST. ENFOQUE",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de asist. mf. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "mfLink": {
      "id": "mfLink",
      "label": "ENCLAVE AYUDA MF Y ANILLO ENFOQUE",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de enclave ayuda mf y anillo enfoque. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "checkFocus": {
      "id": "checkFocus",
      "label": "COMPROB. ENFOQUE",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de comprob. enfoque. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "interlock": {
      "id": "interlock",
      "label": "INTERB. AE PUN.+ÁREA ENF.",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de interb. ae pun.+área enf.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "instant": {
      "id": "instant",
      "label": "AJUSTE AF INSTANTÁNEO",
      "initial": "AF-S",
      "options": [
        "AF-S",
        "AF-C"
      ],
      "rule": "",
      "description": "Ajuste de ajuste af instantáneo. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "dof": {
      "id": "dof",
      "label": "ESC. PROFUNDIDAD DE CAMPO",
      "initial": "PÍXEL",
      "options": [
        "PÍXEL",
        "PELÍCULA"
      ],
      "rule": "",
      "description": "Ajuste de esc. profundidad de campo. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "priority": {
      "id": "priority",
      "label": "PRIORIDAD DISPARO/ENFOQUE",
      "initial": "",
      "options": [
        "@priorityS",
        "@priorityC"
      ],
      "rule": "",
      "description": "Ajuste de prioridad disparo/enfoque. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "limit": {
      "id": "limit",
      "label": "LIMITADOR DE RANGO AF",
      "initial": "PREAJ.1",
      "options": [
        "NO",
        "PERSON.",
        "PREAJ.1",
        "PREAJ.2"
      ],
      "rule": "",
      "description": "Ajuste de limitador de rango af. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "touch": {
      "id": "touch",
      "label": "MODO DE PANTALLA TÁCTIL",
      "initial": "DESACTIVADO",
      "options": [
        "AF",
        "ÁREA",
        "DESACTIVADO"
      ],
      "rule": "",
      "description": "Ajuste de modo de pantalla táctil. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "timer": {
      "id": "timer",
      "label": "AUTODISPARADOR",
      "initial": "NO",
      "options": [
        "2 SEG",
        "10 SEG",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de autodisparador. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "saveTimer": {
      "id": "saveTimer",
      "label": "AJ. GUARDAR TEMP. AUTO.",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de aj. guardar temp. auto.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "timerLamp": {
      "id": "timerLamp",
      "label": "LUZ TEMPORIZADOR AUTO.",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de luz temporizador auto.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "interval": {
      "id": "interval",
      "label": "DISPAR. TEMPORIZ. INTERV.",
      "initial": "",
      "options": [
        "@intervalTime",
        "@intervalCount"
      ],
      "rule": "",
      "description": "Ajuste de dispar. temporiz. interv.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "smooth": {
      "id": "smooth",
      "label": "SUAVIZADO EXPOS. DISP. TEMPOR. INTERVALOS",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de suavizado expos. disp. tempor. intervalos. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "intervalPriority": {
      "id": "intervalPriority",
      "label": "MODO DE PRIORIDAD DE INTERVALO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de modo de prioridad de intervalo. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "aeb": {
      "id": "aeb",
      "label": "AJUSTE DE HORQUILLADO AE",
      "initial": "",
      "options": [
        "@aebFrames",
        "@aebStep",
        "@aebDrive",
        "@aebOrder"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de horquillado ae. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "filmBracket": {
      "id": "filmBracket",
      "label": "SIMULACIÓN PELÍC.CONT.",
      "initial": "",
      "options": [
        "@film1",
        "@film2",
        "@film3"
      ],
      "rule": "",
      "description": "Ajuste de simulación pelíc.cont.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "focusBracket": {
      "id": "focusBracket",
      "label": "AJUSTE BKT DE ENFOQUE",
      "initial": "",
      "options": [
        "@focusBktMode",
        "@focusBktPhotos",
        "@focusBktStep",
        "@focusBktInterval"
      ],
      "rule": "",
      "description": "Ajuste de ajuste bkt de enfoque. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "meter": {
      "id": "meter",
      "label": "FOTOMETRÍA",
      "initial": "MULTI",
      "options": [
        "MULTI",
        "PONDERADA CENTRAL",
        "PUNTUAL",
        "PROMEDIO"
      ],
      "rule": "face",
      "description": "Ajuste de fotometría. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "shutter": {
      "id": "shutter",
      "label": "TIPO DE OBTURADOR",
      "initial": "OBTURADOR MECÁNICO",
      "options": [
        "OBTURADOR MECÁNICO",
        "OBTURADOR ELECTRÓNICO",
        "OBT. COR. DEL. ELE.",
        "MECÁNICO + ELECTRÓNICO",
        "FRONTAL ELECT. + ELECT."
      ],
      "rule": "",
      "description": "Selecciona obturación mecánica, electrónica o primera cortinilla. MS hasta 1/4000 s.",
      "source": "video"
    },
    "flicker": {
      "id": "flicker",
      "label": "REDUCCIÓN PARPADEO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "electronic",
      "description": "Ajuste de reducción parpadeo. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "flickerSS": {
      "id": "flickerSS",
      "label": "AJ. VELOCIDAD OBTURADOR SIN PARPADEO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de aj. velocidad obturador sin parpadeo. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "iso": {
      "id": "iso",
      "label": "ISO",
      "initial": "800",
      "options": [
        "H(102400)",
        "H(51200)",
        "H(25600)",
        "12800",
        "10000",
        "8000",
        "6400",
        "5000",
        "4000",
        "3200",
        "2500",
        "2000",
        "1600",
        "1250",
        "1000",
        "800",
        "640",
        "500",
        "400",
        "320",
        "250",
        "200",
        "160",
        "125",
        "100",
        "80",
        "L40",
        "AUTO1",
        "AUTO2",
        "AUTO3"
      ],
      "rule": "",
      "description": "Ajuste de iso. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "is": {
      "id": "is",
      "label": "ESTABIL. IMAGEN",
      "initial": "CONTINUO",
      "options": [
        "CONTINUO",
        "SOLO DISPARO",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de estabil. imagen. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "crop35": {
      "id": "crop35",
      "label": "MODO FORM. 35 mm",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO",
        "AUTO"
      ],
      "rule": "",
      "description": "Ajuste de modo form. 35 mm. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "fan": {
      "id": "fan",
      "label": "AJ. VENTILADOR DE REFRIGERACIÓN",
      "initial": "AUTO1",
      "options": [
        "AUTO1",
        "AUTO2",
        "BAJO",
        "ALTO",
        "DESACTIVADO"
      ],
      "rule": "",
      "description": "FAN-001 opcional: AUTO1 activa velocidad baja según temperatura, AUTO2 alta; BAJO y ALTO son velocidades continuas y DESACTIVADO apaga el accesorio.",
      "source": "video"
    },
    "flash": {
      "id": "flash",
      "label": "AJUSTE FUNCIÓN FLASH",
      "initial": "",
      "options": [
        "@flashMode",
        "@flashSync"
      ],
      "rule": "electronic",
      "description": "Ajuste de ajuste función flash. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "redEye": {
      "id": "redEye",
      "label": "SUPR. OJOS ROJOS",
      "initial": "NO",
      "options": [
        "FLASH",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de supr. ojos rojos. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "ttl": {
      "id": "ttl",
      "label": "MODO BLOQUEO TTL",
      "initial": "BLOQ. CON ÚLTIMO FLASH",
      "options": [
        "BLOQ. CON ÚLTIMO FLASH",
        "BLOQUEO CON FLASH M."
      ],
      "rule": "",
      "description": "Ajuste de modo bloqueo ttl. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "led": {
      "id": "led",
      "label": "AJUSTE LUZ LED",
      "initial": "NO",
      "options": [
        "NO",
        "CAPTURA",
        "AYUDA AF"
      ],
      "rule": "manual",
      "description": "Ajuste de ajuste luz led. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "commander": {
      "id": "commander",
      "label": "AJUSTE COMMANDER",
      "initial": "",
      "options": [],
      "rule": "manual",
      "description": "Ajuste de ajuste commander. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "ch": {
      "id": "ch",
      "label": "AJUSTE CH",
      "initial": "1",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "rule": "manual",
      "description": "Ajuste de ajuste ch. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "user": {
      "id": "user",
      "label": "AJUSTE DE USUARIO",
      "initial": "",
      "options": [
        "@format",
        "@region",
        "@date",
        "@timeDiff",
        "@lang",
        "@myPhoto",
        "@myMovie",
        "@clean",
        "@batteryAge",
        "@firmware",
        "@reset",
        "@regulation"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de usuario. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "sound": {
      "id": "sound",
      "label": "CONFIG. SONIDO",
      "initial": "",
      "options": [
        "@afBeep",
        "@timerBeep",
        "@buttonVol",
        "@movieVol",
        "@msVol",
        "@msSound",
        "@esVol",
        "@esSound",
        "@playVol"
      ],
      "rule": "",
      "description": "Ajuste de config. sonido. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "screen": {
      "id": "screen",
      "label": "CONFIG. PANTALLA",
      "initial": "",
      "options": [
        "@viewMode",
        "@evfBright",
        "@evfColor",
        "@evfColorAdj",
        "@lcdBright",
        "@lcdColor",
        "@lcdColorAdj",
        "@review",
        "@autorotate",
        "@previewExp",
        "@natural",
        "@grid",
        "@topDisplay",
        "@largeInd"
      ],
      "rule": "",
      "description": "Ajuste de config. pantalla. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "buttons": {
      "id": "buttons",
      "label": "AJUSTE DE BOTÓN/DIAL",
      "initial": "",
      "options": [
        "@focusLever",
        "@qPhoto",
        "@qMovie",
        "@fn",
        "@dials",
        "@ssDial",
        "@dialDirection",
        "@shutterAF",
        "@shutterAE",
        "@noLens",
        "@noCard",
        "@focusRing",
        "@focusRingFn",
        "@aeLock",
        "@awbLock",
        "@expButton"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de botón/dial. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "power": {
      "id": "power",
      "label": "CONTROL ENERGÍA",
      "initial": "",
      "options": [
        "@autoOff",
        "@performance",
        "@standby",
        "@eco",
        "@temp"
      ],
      "rule": "",
      "description": "Ajuste de control energía. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "saveData": {
      "id": "saveData",
      "label": "CONF. DAT. GUARD.",
      "initial": "",
      "options": [
        "@counter",
        "@fileName",
        "@slotMode",
        "@slot",
        "@folder",
        "@copyright",
        "@title",
        "@iptc"
      ],
      "rule": "",
      "description": "Ajuste de conf. dat. guard.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "connectionEdit": {
      "id": "connectionEdit",
      "label": "CREAR/EDITAR AJUSTES CONEXIÓN",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de crear/editar ajustes conexión. Acción pendiente de reproducir.",
      "source": "video"
    },
    "connection": {
      "id": "connection",
      "label": "SELECC. AJUSTES CONEXIÓN",
      "initial": "DISPARO AUTO TETHER USB",
      "options": [
        "AJUSTES GLOBALES",
        "LECTOR DE TARJETA USB",
        "DISPARO AUTO TETHER USB",
        "DISPARO FIJO TETHER USB",
        "CONV. USB RAW/REST. C. SEG.",
        "WEBCAM USB",
        "NO CREADO"
      ],
      "rule": "",
      "description": "Ajuste de selecc. ajustes conexión. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "airplane": {
      "id": "airplane",
      "label": "MODO AVIÓN",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de modo avión. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "bluetooth": {
      "id": "bluetooth",
      "label": "AJUSTES Bluetooth/SMARTPHONE",
      "initial": "",
      "options": [
        "@pair",
        "@pairTarget",
        "@pairDelete",
        "@deviceList",
        "@bt",
        "@autoTransfer",
        "@locationSync",
        "@deviceName",
        "@connectOff",
        "@transferOff",
        "@phoneSize",
        "@wifiBand",
        "@fileType"
      ],
      "rule": "",
      "description": "Ajuste de ajustes bluetooth/smartphone. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "frameio": {
      "id": "frameio",
      "label": "Frame.io Camera to Cloud",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de frame.io camera to cloud. Acción pendiente de reproducir.",
      "source": "video"
    },
    "ftp": {
      "id": "ftp",
      "label": "AJUSTES FTP OPCIONALES",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de ajustes ftp opcionales. Acción pendiente de reproducir.",
      "source": "video"
    },
    "usbPower": {
      "id": "usbPower",
      "label": "AJUST. ALIMEN. USB/COMUNIC.",
      "initial": "AUTO",
      "options": [
        "AUTO",
        "ALIMEN. SÍ/COMUN. NO",
        "ALIMEN. NO/COMUN. SÍ"
      ],
      "rule": "",
      "description": "Ajuste de ajust. alimen. usb/comunic.. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "networkInfo": {
      "id": "networkInfo",
      "label": "INFORMACIÓN",
      "initial": "",
      "options": [
        "@hwInfo",
        "@netError"
      ],
      "rule": "",
      "description": "Ajuste de información. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "networkReset": {
      "id": "networkReset",
      "label": "REINICIAR AJUSTES DE RED",
      "initial": "",
      "options": [
        "ACEPTAR",
        "ANULAR"
      ],
      "rule": "manual",
      "description": "Ajuste de reiniciar ajustes de red. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "favorites": {
      "id": "favorites",
      "label": "MI MENÚ",
      "initial": "",
      "options": [
        "@myPhoto"
      ],
      "rule": "",
      "description": "Ajuste de mi menú. Opciones de práctica; cobertura parcial.",
      "source": "video"
    },
    "movieList": {
      "id": "movieList",
      "label": "LISTA DE AJUSTES DE VÍDEO",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de lista de ajustes de vídeo. Acción pendiente de reproducir.",
      "source": "manual"
    },
    "movieFormat": {
      "id": "movieFormat",
      "label": "FORMATO DE IMAGEN",
      "initial": "GF",
      "options": [
        "GF",
        "Premista",
        "35mm",
        "ANAMÓRFICO (35mm)",
        "ANAMÓRFICO (GF)"
      ],
      "rule": "",
      "description": "Ajuste de formato de imagen. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "movieMode": {
      "id": "movieMode",
      "label": "MODO VÍDEO",
      "initial": "",
      "options": [
        "@movieRes",
        "@movieFps",
        "@movieRate"
      ],
      "rule": "",
      "description": "Ajuste de modo vídeo. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "highSpeed": {
      "id": "highSpeed",
      "label": "GRAB. ALTA VEL.",
      "initial": "NO",
      "options": [
        "NO",
        "100P",
        "120P"
      ],
      "rule": "",
      "description": "Ajuste de grab. alta vel.. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "movieTimer": {
      "id": "movieTimer",
      "label": "TEMPORIZADOR",
      "initial": "NO",
      "options": [
        "2 SEG",
        "10 SEG",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de temporizador. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "movieCard": {
      "id": "movieCard",
      "label": "AJUSTE GRABACIÓN TARJETA",
      "initial": "",
      "options": [
        "@movieCodec",
        "@movieSlot",
        "@log"
      ],
      "rule": "",
      "description": "Ajuste de ajuste grabación tarjeta. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "hdmi": {
      "id": "hdmi",
      "label": "AJUSTE DE SALIDA HDMI",
      "initial": "",
      "options": [
        "@hdmiInfo",
        "@hdmiRaw"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de salida hdmi. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "movieCrop": {
      "id": "movieCrop",
      "label": "AJUSTE AUMENTO RECORTE VÍDEO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de ajuste aumento recorte vídeo. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "movieIS": {
      "id": "movieIS",
      "label": "MODO ESTABIL. IMAGEN",
      "initial": "IBIS/OIS",
      "options": [
        "IBIS/OIS",
        "IBIS/OIS + DIS",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de modo estabil. imagen. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "movieBoost": {
      "id": "movieBoost",
      "label": "AUMENTO MODO ESTABIL. IMAGEN",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de aumento modo estabil. imagen. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "zebra": {
      "id": "zebra",
      "label": "AJUSTE CEBRA",
      "initial": "NO",
      "options": [
        "NO",
        "DERECHA",
        "IZQUIERDA"
      ],
      "rule": "",
      "description": "Ajuste de ajuste cebra. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "zebraLevel": {
      "id": "zebraLevel",
      "label": "NIVEL DE CEBRA",
      "initial": "70",
      "options": [
        "50",
        "60",
        "65",
        "70",
        "75",
        "80",
        "85",
        "90",
        "95",
        "100"
      ],
      "rule": "",
      "description": "Ajuste de nivel de cebra. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "movieControl": {
      "id": "movieControl",
      "label": "CONTROL OPTIMIZADO VÍDEO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de control optimizado vídeo. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mFilm": {
      "id": "mFilm",
      "label": "SIMULAC. PELÍCULA",
      "initial": "PROVIA/ESTÁNDAR",
      "options": [
        "PROVIA/ESTÁNDAR",
        "Velvia/VÍVIDA",
        "ASTIA/BAJO",
        "CLASSIC CHROME",
        "REALA ACE",
        "PRO Neg. Hi",
        "PRO Neg. Std",
        "Neg. CLÁSICO",
        "Neg. NOSTÁLGICO",
        "ETERNA/CINE",
        "ETERNA BLEACH BYPASS",
        "ACROS",
        "ACROS+FILTRO AMARILLO",
        "ACROS+FILTRO ROJO",
        "ACROS+FILTRO VERDE",
        "MONOCROMO",
        "MONOCROMO+FILTRO AMAR.",
        "MONOCROMO+FILTRO ROJO",
        "MONOCROMO+FILTRO VERDE",
        "SEPIA"
      ],
      "rule": "",
      "description": "Ajuste de simulac. película. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mMono": {
      "id": "mMono",
      "label": "COLOR MONOCROMÁTICO",
      "initial": "",
      "options": [
        "@monoWC",
        "@monoMG"
      ],
      "rule": "",
      "description": "Ajuste de color monocromático. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mDR": {
      "id": "mDR",
      "label": "RANGO DINÁMICO",
      "initial": "DR100",
      "options": [
        "DR100",
        "DR200",
        "DR400"
      ],
      "rule": "",
      "description": "Ajuste de rango dinámico. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mWB": {
      "id": "mWB",
      "label": "EQUILIBRIO BLANCO",
      "initial": "AUTO",
      "options": [
        "AUTO",
        "TEMPERATURA COLOR",
        "LUZ DÍA",
        "SOMBRA"
      ],
      "rule": "",
      "description": "Ajuste de equilibrio blanco. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mTone": {
      "id": "mTone",
      "label": "CURVA DE TONO",
      "initial": "",
      "options": [
        "@mHighlight",
        "@mShadow"
      ],
      "rule": "",
      "description": "Ajuste de curva de tono. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mColor": {
      "id": "mColor",
      "label": "COLOR",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4"
      ],
      "rule": "",
      "description": "Ajuste de color. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mSharp": {
      "id": "mSharp",
      "label": "NITIDEZ",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4"
      ],
      "rule": "",
      "description": "Ajuste de nitidez. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mNR": {
      "id": "mNR",
      "label": "REDUCCIÓN RUIDO ISO ALTO",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4"
      ],
      "rule": "",
      "description": "Ajuste de reducción ruido iso alto. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "interNR": {
      "id": "interNR",
      "label": "REDUCCIÓN RUIDO ENTRE CUADROS",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de reducción ruido entre cuadros. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "logPriority": {
      "id": "logPriority",
      "label": "PRIORIDAD RANGO D F-Log2",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "log",
      "description": "Ajuste de prioridad rango d f-log2. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mPeripheral": {
      "id": "mPeripheral",
      "label": "CORR. ILUM. PERIFÉRICA",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de corr. ilum. periférica. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mArea": {
      "id": "mArea",
      "label": "ÁREA DE ENFOQUE",
      "initial": "",
      "options": [
        "AJUSTAR"
      ],
      "rule": "",
      "description": "Ajuste de área de enfoque. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mAF": {
      "id": "mAF",
      "label": "MODO AF",
      "initial": "ÁREA",
      "options": [
        "ÁREA",
        "MULTI"
      ],
      "rule": "",
      "description": "Ajuste de modo af. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mAFspeed": {
      "id": "mAFspeed",
      "label": "VELOCIDAD AF",
      "initial": "0",
      "options": [
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5"
      ],
      "rule": "",
      "description": "Ajuste de velocidad af. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mAFtrack": {
      "id": "mAFtrack",
      "label": "SENSIBILIDAD SEGUIMIENTO AF",
      "initial": "0",
      "options": [
        "0",
        "1",
        "2",
        "3",
        "4"
      ],
      "rule": "",
      "description": "Ajuste de sensibilidad seguimiento af. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "mic": {
      "id": "mic",
      "label": "AJUSTE NIVEL MIC INTERNO",
      "initial": "AUTO",
      "options": [
        "AUTO",
        "MANUAL",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de ajuste nivel mic interno. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "externalMic": {
      "id": "externalMic",
      "label": "AJUSTE NIVEL MIC EXTERNO",
      "initial": "AUTO",
      "options": [
        "AUTO",
        "MANUAL",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de ajuste nivel mic externo. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "limiter": {
      "id": "limiter",
      "label": "LIMITADOR NIVEL MIC",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de limitador nivel mic. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "wind": {
      "id": "wind",
      "label": "FILTRO VIENTO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de filtro viento. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "lowcut": {
      "id": "lowcut",
      "label": "FILTRO CORTE BAJO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de filtro corte bajo. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "headphone": {
      "id": "headphone",
      "label": "VOLUMEN AURICULARES",
      "initial": "5",
      "options": [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "rule": "",
      "description": "Ajuste de volumen auriculares. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "tcDisplay": {
      "id": "tcDisplay",
      "label": "VISUALIZACIÓN CÓDIGO TIEMPO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de visualización código tiempo. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "tcStart": {
      "id": "tcStart",
      "label": "AJUSTE HORA INICIO",
      "initial": "",
      "options": [
        "RESTABLECER"
      ],
      "rule": "",
      "description": "Ajuste de ajuste hora inicio. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "tcRun": {
      "id": "tcRun",
      "label": "AJUSTE RECUENTO",
      "initial": "REC RUN",
      "options": [
        "REC RUN",
        "FREE RUN"
      ],
      "rule": "",
      "description": "Ajuste de ajuste recuento. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "tcDrop": {
      "id": "tcDrop",
      "label": "DROP FRAME",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de drop frame. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "tcHDMI": {
      "id": "tcHDMI",
      "label": "SALIDA CÓDIGO TIEMPO HDMI",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de salida código tiempo hdmi. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "rawType": {
      "id": "rawType",
      "label": "TIPO GRABACIÓN",
      "initial": "SIN PÉRD.",
      "options": [
        "SIN COMPRIMIR",
        "SIN PÉRD.",
        "COMPRIMIDO"
      ],
      "rule": "",
      "description": "Ajuste de tipo grabación. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "rawBits": {
      "id": "rawBits",
      "label": "PROF. SALIDA (bit)",
      "initial": "14 bits",
      "options": [
        "16 bits",
        "14 bits"
      ],
      "rule": "",
      "description": "Profundidad RAW: 14 bits o 16 bits en foto fija y Pixel Shift; otros avances usan 14 bits.",
      "source": "mixed"
    },
    "monoWC": {
      "id": "monoWC",
      "label": "WC",
      "initial": "0",
      "options": [
        "+18",
        "+17",
        "+16",
        "+15",
        "+14",
        "+13",
        "+12",
        "+11",
        "+10",
        "+9",
        "+8",
        "+7",
        "+6",
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5",
        "-6",
        "-7",
        "-8",
        "-9",
        "-10",
        "-11",
        "-12",
        "-13",
        "-14",
        "-15",
        "-16",
        "-17",
        "-18"
      ],
      "rule": "",
      "description": "Ajuste de wc. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "monoMG": {
      "id": "monoMG",
      "label": "MG",
      "initial": "0",
      "options": [
        "+18",
        "+17",
        "+16",
        "+15",
        "+14",
        "+13",
        "+12",
        "+11",
        "+10",
        "+9",
        "+8",
        "+7",
        "+6",
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5",
        "-6",
        "-7",
        "-8",
        "-9",
        "-10",
        "-11",
        "-12",
        "-13",
        "-14",
        "-15",
        "-16",
        "-17",
        "-18"
      ],
      "rule": "",
      "description": "Ajuste de mg. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "grainStrength": {
      "id": "grainStrength",
      "label": "ASPEREZA",
      "initial": "NO",
      "options": [
        "FUERTE",
        "DÉBIL",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de aspereza. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "grainSize": {
      "id": "grainSize",
      "label": "TAMAÑO",
      "initial": "PEQUEÑO",
      "options": [
        "GRANDE",
        "PEQUEÑO"
      ],
      "rule": "",
      "description": "Ajuste de tamaño. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "highlight": {
      "id": "highlight",
      "label": "REFLEJOS",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2"
      ],
      "rule": "",
      "description": "Ajuste de reflejos. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "shadow": {
      "id": "shadow",
      "label": "SOMBRAS",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2"
      ],
      "rule": "",
      "description": "Ajuste de sombras. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "wbKelvin": {
      "id": "wbKelvin",
      "label": "TEMPERATURA COLOR",
      "initial": "4490K",
      "options": [
        "2500K",
        "3200K",
        "4000K",
        "4490K",
        "5000K",
        "5600K",
        "6500K",
        "10000K"
      ],
      "rule": "",
      "description": "Ajuste de temperatura color. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "wbR": {
      "id": "wbR",
      "label": "R",
      "initial": "0",
      "options": [
        "+9",
        "+8",
        "+7",
        "+6",
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5",
        "-6",
        "-7",
        "-8",
        "-9"
      ],
      "rule": "",
      "description": "Ajuste de r. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "wbB": {
      "id": "wbB",
      "label": "B",
      "initial": "0",
      "options": [
        "+9",
        "+8",
        "+7",
        "+6",
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5",
        "-6",
        "-7",
        "-8",
        "-9"
      ],
      "rule": "",
      "description": "Ajuste de b. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "custom1": {
      "id": "custom1",
      "label": "PERSONALIZADO 1",
      "initial": "",
      "options": [
        "GUARDAR AJUSTES ACTUALES",
        "CARGAR",
        "RESTABLECER"
      ],
      "rule": "",
      "description": "Ajuste de personalizado 1. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "custom2": {
      "id": "custom2",
      "label": "PERSONALIZADO 2",
      "initial": "",
      "options": [
        "GUARDAR AJUSTES ACTUALES",
        "CARGAR",
        "RESTABLECER"
      ],
      "rule": "",
      "description": "Ajuste de personalizado 2. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "custom3": {
      "id": "custom3",
      "label": "PERSONALIZADO 3",
      "initial": "",
      "options": [
        "GUARDAR AJUSTES ACTUALES",
        "CARGAR",
        "RESTABLECER"
      ],
      "rule": "",
      "description": "Ajuste de personalizado 3. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "custom4": {
      "id": "custom4",
      "label": "PERSONALIZADO 4",
      "initial": "",
      "options": [
        "GUARDAR AJUSTES ACTUALES",
        "CARGAR",
        "RESTABLECER"
      ],
      "rule": "",
      "description": "Ajuste de personalizado 4. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "custom5": {
      "id": "custom5",
      "label": "PERSONALIZADO 5",
      "initial": "",
      "options": [
        "GUARDAR AJUSTES ACTUALES",
        "CARGAR",
        "RESTABLECER"
      ],
      "rule": "",
      "description": "Ajuste de personalizado 5. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "custom6": {
      "id": "custom6",
      "label": "PERSONALIZADO 6",
      "initial": "",
      "options": [
        "GUARDAR AJUSTES ACTUALES",
        "CARGAR",
        "RESTABLECER"
      ],
      "rule": "",
      "description": "Ajuste de personalizado 6. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "lens1": {
      "id": "lens1",
      "label": "OBJETIVO 1",
      "initial": "0mm",
      "options": [
        "0mm",
        "23mm",
        "32mm",
        "45mm",
        "50mm",
        "63mm",
        "80mm",
        "110mm",
        "120mm",
        "250mm"
      ],
      "rule": "",
      "description": "Ajuste de objetivo 1. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "lens2": {
      "id": "lens2",
      "label": "OBJETIVO 2",
      "initial": "0mm",
      "options": [
        "0mm",
        "23mm",
        "32mm",
        "45mm",
        "50mm",
        "63mm",
        "80mm",
        "110mm",
        "120mm",
        "250mm"
      ],
      "rule": "",
      "description": "Ajuste de objetivo 2. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "lens3": {
      "id": "lens3",
      "label": "OBJETIVO 3",
      "initial": "0mm",
      "options": [
        "0mm",
        "23mm",
        "32mm",
        "45mm",
        "50mm",
        "63mm",
        "80mm",
        "110mm",
        "120mm",
        "250mm"
      ],
      "rule": "",
      "description": "Ajuste de objetivo 3. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "lens4": {
      "id": "lens4",
      "label": "OBJETIVO 4",
      "initial": "0mm",
      "options": [
        "0mm",
        "23mm",
        "32mm",
        "45mm",
        "50mm",
        "63mm",
        "80mm",
        "110mm",
        "120mm",
        "250mm"
      ],
      "rule": "",
      "description": "Ajuste de objetivo 4. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "lens5": {
      "id": "lens5",
      "label": "OBJETIVO 5",
      "initial": "0mm",
      "options": [
        "0mm",
        "23mm",
        "32mm",
        "45mm",
        "50mm",
        "63mm",
        "80mm",
        "110mm",
        "120mm",
        "250mm"
      ],
      "rule": "",
      "description": "Ajuste de objetivo 5. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "lens6": {
      "id": "lens6",
      "label": "OBJETIVO 6",
      "initial": "0mm",
      "options": [
        "0mm",
        "23mm",
        "32mm",
        "45mm",
        "50mm",
        "63mm",
        "80mm",
        "110mm",
        "120mm",
        "250mm"
      ],
      "rule": "",
      "description": "Ajuste de objetivo 6. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "zone1": {
      "id": "zone1",
      "label": "ZONA PERSONALIZADA 1",
      "initial": "5x3",
      "options": [
        "3x3",
        "5x3",
        "5x5",
        "7x3",
        "7x7",
        "7x1"
      ],
      "rule": "",
      "description": "Ajuste de zona personalizada 1. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "zone2": {
      "id": "zone2",
      "label": "ZONA PERSONALIZADA 2",
      "initial": "7x3",
      "options": [
        "3x3",
        "5x3",
        "5x5",
        "7x3",
        "7x7",
        "7x1"
      ],
      "rule": "",
      "description": "Ajuste de zona personalizada 2. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "zone3": {
      "id": "zone3",
      "label": "ZONA PERSONALIZADA 3",
      "initial": "7x1",
      "options": [
        "3x3",
        "5x3",
        "5x5",
        "7x3",
        "7x7",
        "7x1"
      ],
      "rule": "",
      "description": "Ajuste de zona personalizada 3. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "all1": {
      "id": "all1",
      "label": "UN SOLO PUNTO",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de un solo punto. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "all2": {
      "id": "all2",
      "label": "ZONA",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de zona. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "all3": {
      "id": "all3",
      "label": "ZONA PERSONALIZADA",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de zona personalizada. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "all4": {
      "id": "all4",
      "label": "AMPLIO/SEGUIMIENTO",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de amplio/seguimiento. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "priorityS": {
      "id": "priorityS",
      "label": "SELECC. PRIORIDAD AF-S",
      "initial": "ENFOQUE",
      "options": [
        "DISPARO",
        "ENFOQUE"
      ],
      "rule": "",
      "description": "Ajuste de selecc. prioridad af-s. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "priorityC": {
      "id": "priorityC",
      "label": "SELECC. PRIORIDAD AF-C",
      "initial": "DISPARO",
      "options": [
        "DISPARO",
        "ENFOQUE"
      ],
      "rule": "",
      "description": "Ajuste de selecc. prioridad af-c. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "intervalTime": {
      "id": "intervalTime",
      "label": "INTERVALO",
      "initial": "1 SEG",
      "options": [
        "1 SEG",
        "2 SEG",
        "5 SEG",
        "10 SEG",
        "30 SEG",
        "1 MIN"
      ],
      "rule": "",
      "description": "Ajuste de intervalo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "intervalCount": {
      "id": "intervalCount",
      "label": "NÚMERO DE TOMAS",
      "initial": "1",
      "options": [
        "1",
        "10",
        "50",
        "100",
        "999"
      ],
      "rule": "",
      "description": "Ajuste de número de tomas. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "aebFrames": {
      "id": "aebFrames",
      "label": "FOTOS",
      "initial": "3",
      "options": [
        "3",
        "5",
        "7",
        "9"
      ],
      "rule": "",
      "description": "Ajuste de fotos. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "aebStep": {
      "id": "aebStep",
      "label": "PASO",
      "initial": "1/3",
      "options": [
        "1/3",
        "2/3",
        "1",
        "2",
        "3"
      ],
      "rule": "",
      "description": "Ajuste de paso. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "aebDrive": {
      "id": "aebDrive",
      "label": "AJUSTE DE 1 CUADRO/CONTINUO",
      "initial": "CONTINUO",
      "options": [
        "1 CUADRO",
        "CONTINUO"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de 1 cuadro/continuo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "aebOrder": {
      "id": "aebOrder",
      "label": "AJUSTE DE SECUENCIA",
      "initial": "−→0→+",
      "options": [
        "0→+→−",
        "0→−→+",
        "−→0→+",
        "+→0→−"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de secuencia. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "film1": {
      "id": "film1",
      "label": "PELÍCULA 1",
      "initial": "PROVIA/ESTÁNDAR",
      "options": [
        "PROVIA/ESTÁNDAR",
        "Velvia/VÍVIDA",
        "ASTIA/BAJO",
        "CLASSIC CHROME",
        "REALA ACE",
        "PRO Neg. Hi",
        "PRO Neg. Std",
        "Neg. CLÁSICO",
        "Neg. NOSTÁLGICO",
        "ETERNA/CINE",
        "ETERNA BLEACH BYPASS",
        "ACROS",
        "ACROS+FILTRO AMARILLO",
        "ACROS+FILTRO ROJO",
        "ACROS+FILTRO VERDE",
        "MONOCROMO",
        "MONOCROMO+FILTRO AMAR.",
        "MONOCROMO+FILTRO ROJO",
        "MONOCROMO+FILTRO VERDE",
        "SEPIA"
      ],
      "rule": "",
      "description": "Ajuste de película 1. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "film2": {
      "id": "film2",
      "label": "PELÍCULA 2",
      "initial": "Velvia/VÍVIDA",
      "options": [
        "PROVIA/ESTÁNDAR",
        "Velvia/VÍVIDA",
        "ASTIA/BAJO",
        "CLASSIC CHROME",
        "REALA ACE",
        "PRO Neg. Hi",
        "PRO Neg. Std",
        "Neg. CLÁSICO",
        "Neg. NOSTÁLGICO",
        "ETERNA/CINE",
        "ETERNA BLEACH BYPASS",
        "ACROS",
        "ACROS+FILTRO AMARILLO",
        "ACROS+FILTRO ROJO",
        "ACROS+FILTRO VERDE",
        "MONOCROMO",
        "MONOCROMO+FILTRO AMAR.",
        "MONOCROMO+FILTRO ROJO",
        "MONOCROMO+FILTRO VERDE",
        "SEPIA"
      ],
      "rule": "",
      "description": "Ajuste de película 2. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "film3": {
      "id": "film3",
      "label": "PELÍCULA 3",
      "initial": "ASTIA/BAJO",
      "options": [
        "PROVIA/ESTÁNDAR",
        "Velvia/VÍVIDA",
        "ASTIA/BAJO",
        "CLASSIC CHROME",
        "REALA ACE",
        "PRO Neg. Hi",
        "PRO Neg. Std",
        "Neg. CLÁSICO",
        "Neg. NOSTÁLGICO",
        "ETERNA/CINE",
        "ETERNA BLEACH BYPASS",
        "ACROS",
        "ACROS+FILTRO AMARILLO",
        "ACROS+FILTRO ROJO",
        "ACROS+FILTRO VERDE",
        "MONOCROMO",
        "MONOCROMO+FILTRO AMAR.",
        "MONOCROMO+FILTRO ROJO",
        "MONOCROMO+FILTRO VERDE",
        "SEPIA"
      ],
      "rule": "",
      "description": "Ajuste de película 3. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "focusBktMode": {
      "id": "focusBktMode",
      "label": "MODO",
      "initial": "MANUAL",
      "options": [
        "MANUAL",
        "AUTO"
      ],
      "rule": "",
      "description": "Ajuste de modo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "focusBktPhotos": {
      "id": "focusBktPhotos",
      "label": "FOTOS",
      "initial": "1",
      "options": [
        "1",
        "10",
        "50",
        "100",
        "999"
      ],
      "rule": "",
      "description": "Ajuste de fotos. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "focusBktStep": {
      "id": "focusBktStep",
      "label": "PASO",
      "initial": "1",
      "options": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "rule": "",
      "description": "Ajuste de paso. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "focusBktInterval": {
      "id": "focusBktInterval",
      "label": "INTERVALO",
      "initial": "0 s",
      "options": [
        "0 s",
        "1 s",
        "2 s",
        "5 s",
        "10 s"
      ],
      "rule": "",
      "description": "Ajuste de intervalo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "flashMode": {
      "id": "flashMode",
      "label": "MODO",
      "initial": "TERMINAL DE SINCRONIZACIÓN",
      "options": [
        "TERMINAL DE SINCRONIZACIÓN",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de modo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "flashSync": {
      "id": "flashSync",
      "label": "SYNC.",
      "initial": "FRONT",
      "options": [
        "FRONT",
        "REAR"
      ],
      "rule": "",
      "description": "Ajuste de sync.. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "format": {
      "id": "format",
      "label": "FORMATEAR",
      "initial": "",
      "options": [
        "@format1",
        "@format2"
      ],
      "rule": "",
      "description": "Ajuste de formatear. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "format1": {
      "id": "format1",
      "label": "RANURA 1",
      "initial": "",
      "options": [
        "ACEPTAR",
        "ANULAR"
      ],
      "rule": "card1",
      "description": "Ajuste de ranura 1. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "format2": {
      "id": "format2",
      "label": "RANURA 2",
      "initial": "",
      "options": [
        "ACEPTAR",
        "ANULAR"
      ],
      "rule": "card2",
      "description": "Ajuste de ranura 2. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "region": {
      "id": "region",
      "label": "AJUSTE DE ÁREA",
      "initial": "GMT +0:00",
      "options": [
        "GMT +0:00",
        "GMT +1:00",
        "GMT +2:00"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de área. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "date": {
      "id": "date",
      "label": "FECHA/HORA",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de fecha/hora. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "timeDiff": {
      "id": "timeDiff",
      "label": "DIF.HORA",
      "initial": "ORIGEN",
      "options": [
        "ORIGEN",
        "LOCAL"
      ],
      "rule": "",
      "description": "Ajuste de dif.hora. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "lang": {
      "id": "lang",
      "label": "LANG.",
      "initial": "ESPAÑOL",
      "options": [
        "ENGLISH",
        "FRANÇAIS",
        "DEUTSCH",
        "ESPAÑOL",
        "PORTUGUÊS",
        "ITALIANO"
      ],
      "rule": "",
      "description": "Ajuste de lang.. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "myPhoto": {
      "id": "myPhoto",
      "label": "AJUSTE DE MI MENÚ FOTO",
      "initial": "",
      "options": [
        "@addFav",
        "@clearFav"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de mi menú foto. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "myMovie": {
      "id": "myMovie",
      "label": "AJUSTE DE MI MENÚ VÍDEO",
      "initial": "",
      "options": [
        "@addFav",
        "@clearFav"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de mi menú vídeo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "addFav": {
      "id": "addFav",
      "label": "AÑADIR ELEMENTOS",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de añadir elementos. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "clearFav": {
      "id": "clearFav",
      "label": "ELIMINAR ELEMENTOS",
      "initial": "",
      "options": [
        "ACEPTAR",
        "ANULAR"
      ],
      "rule": "",
      "description": "Ajuste de eliminar elementos. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "clean": {
      "id": "clean",
      "label": "LIMPIEZA DEL SENSOR",
      "initial": "",
      "options": [
        "@cleanNow",
        "@cleanOn",
        "@cleanOff"
      ],
      "rule": "",
      "description": "Ajuste de limpieza del sensor. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "cleanNow": {
      "id": "cleanNow",
      "label": "ACEPTAR",
      "initial": "",
      "options": [
        "ACEPTAR",
        "ANULAR"
      ],
      "rule": "",
      "description": "Ajuste de aceptar. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "cleanOn": {
      "id": "cleanOn",
      "label": "CUANDO ESTÁ ENCENDIDA",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de cuando está encendida. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "cleanOff": {
      "id": "cleanOff",
      "label": "CUANDO ESTÁ APAGADA",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de cuando está apagada. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "batteryAge": {
      "id": "batteryAge",
      "label": "EDAD DE LA BATERÍA",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de edad de la batería. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "firmware": {
      "id": "firmware",
      "label": "ACTUALIZACIÓN DE FIRMWARE",
      "initial": "NO CONFIRMADO",
      "options": [],
      "rule": "",
      "description": "Ajuste de actualización de firmware. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "reset": {
      "id": "reset",
      "label": "REINICIAR",
      "initial": "",
      "options": [
        "REINIC.MENÚ FOTO",
        "REINICIO DE MENÚ VÍDEO",
        "RESTAB. CONFIG.",
        "INICIALIZAR"
      ],
      "rule": "",
      "description": "Ajuste de reiniciar. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "regulation": {
      "id": "regulation",
      "label": "REGULACIÓN",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de regulación. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "afBeep": {
      "id": "afBeep",
      "label": "VOL. PITIDO AF",
      "initial": "NO",
      "options": [
        "ALTO",
        "MEDIO",
        "BAJO",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de vol. pitido af. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "timerBeep": {
      "id": "timerBeep",
      "label": "VOL. PITIDO TEMP. AUTOMÁT.",
      "initial": "BAJO",
      "options": [
        "ALTO",
        "MEDIO",
        "BAJO",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de vol. pitido temp. automát.. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "buttonVol": {
      "id": "buttonVol",
      "label": "VOLUMEN BOTONES",
      "initial": "NO",
      "options": [
        "ALTO",
        "MEDIO",
        "BAJO",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de volumen botones. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "movieVol": {
      "id": "movieVol",
      "label": "VOLUMEN INICIO/PARADA GRAB.",
      "initial": "NO",
      "options": [
        "ALTO",
        "MEDIO",
        "BAJO",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de volumen inicio/parada grab.. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "msVol": {
      "id": "msVol",
      "label": "MS EF VOL. OBTUR. ELECTRÓNICO",
      "initial": "NO",
      "options": [
        "ALTO",
        "MEDIO",
        "BAJO",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de ms ef vol. obtur. electrónico. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "msSound": {
      "id": "msSound",
      "label": "MS EF SON. OBTUR. ELECTRÓNICO",
      "initial": "1",
      "options": [
        "1",
        "2",
        "3"
      ],
      "rule": "",
      "description": "Ajuste de ms ef son. obtur. electrónico. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "esVol": {
      "id": "esVol",
      "label": "ES VOL. OBTUR. ELECTRÓNICO",
      "initial": "BAJO",
      "options": [
        "ALTO",
        "MEDIO",
        "BAJO",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de es vol. obtur. electrónico. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "esSound": {
      "id": "esSound",
      "label": "ES SON. OBTUR. ELECTRÓNICO",
      "initial": "1",
      "options": [
        "1",
        "2",
        "3"
      ],
      "rule": "",
      "description": "Ajuste de es son. obtur. electrónico. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "playVol": {
      "id": "playVol",
      "label": "VOL. REPRODUCCIÓN",
      "initial": "7",
      "options": [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "rule": "",
      "description": "Ajuste de vol. reproducción. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "viewMode": {
      "id": "viewMode",
      "label": "AJUSTE MODO VISOR",
      "initial": "SOLO LCD",
      "options": [
        "SENSOR OCULAR",
        "SOLO LCD",
        "SOLO EVF",
        "SOLO EVF + SENSOR OCULAR",
        "SENSOR OCULAR+IMAGEN LCD"
      ],
      "rule": "",
      "description": "Ajuste de ajuste modo visor. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "evfBright": {
      "id": "evfBright",
      "label": "BRILLO EVF",
      "initial": "+4",
      "options": [
        "AUTO",
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5",
        "-6",
        "-7"
      ],
      "rule": "",
      "description": "Ajuste de brillo evf. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "evfColor": {
      "id": "evfColor",
      "label": "COLOR EVF",
      "initial": "0",
      "options": [
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5"
      ],
      "rule": "",
      "description": "Ajuste de color evf. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "evfColorAdj": {
      "id": "evfColorAdj",
      "label": "AJUSTE DE COLOR EVF",
      "initial": "R:0 B:0",
      "options": [],
      "rule": "",
      "description": "Ajuste de ajuste de color evf. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "lcdBright": {
      "id": "lcdBright",
      "label": "BRILLO LCD",
      "initial": "+4",
      "options": [
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5"
      ],
      "rule": "",
      "description": "Ajuste de brillo lcd. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "lcdColor": {
      "id": "lcdColor",
      "label": "COLOR LCD",
      "initial": "0",
      "options": [
        "+5",
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2",
        "-3",
        "-4",
        "-5"
      ],
      "rule": "",
      "description": "Ajuste de color lcd. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "lcdColorAdj": {
      "id": "lcdColorAdj",
      "label": "AJUSTE DE COLOR LCD",
      "initial": "R:0 B:0",
      "options": [],
      "rule": "",
      "description": "Ajuste de ajuste de color lcd. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "review": {
      "id": "review",
      "label": "MOSTRAR FOTO",
      "initial": "NO",
      "options": [
        "CONTINUO",
        "1.5 SEG",
        "0.5 SEG",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de mostrar foto. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "autorotate": {
      "id": "autorotate",
      "label": "INFO. GIRO AUTOMÁTICO",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "manual",
      "description": "Ajuste de info. giro automático. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "previewExp": {
      "id": "previewExp",
      "label": "VER. EXP./EQUILIBRIO BLANCO MODO MANUAL",
      "initial": "PREV. EXP./WB",
      "options": [
        "PREV. EXP./WB",
        "PREV. WB",
        "NO"
      ],
      "rule": "manual",
      "description": "Ajuste de ver. exp./equilibrio blanco modo manual. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "natural": {
      "id": "natural",
      "label": "VISTA EN DIRECTO NATURAL",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "manual",
      "description": "Ajuste de vista en directo natural. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "grid": {
      "id": "grid",
      "label": "GUÍA DE ENCUADRE",
      "initial": "CUADRÍCULA 9",
      "options": [
        "CUADRÍCULA 9",
        "CUADRÍCULA 24",
        "ENCUADRE HD"
      ],
      "rule": "manual",
      "description": "Ajuste de guía de encuadre. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "topDisplay": {
      "id": "topDisplay",
      "label": "AJUSTE MONITOR SECUNDARIO",
      "initial": "",
      "options": [
        "@topPhoto",
        "@topMovie"
      ],
      "rule": "manual",
      "description": "Ajuste de ajuste monitor secundario. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "topPhoto": {
      "id": "topPhoto",
      "label": "MODO FOTO",
      "initial": "INFORMACIÓN",
      "options": [
        "INFORMACIÓN",
        "DIALES",
        "HISTOGRAMA"
      ],
      "rule": "",
      "description": "Ajuste de modo foto. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "topMovie": {
      "id": "topMovie",
      "label": "MODO VÍDEO",
      "initial": "INFORMACIÓN",
      "options": [
        "INFORMACIÓN",
        "DIALES",
        "HISTOGRAMA"
      ],
      "rule": "",
      "description": "Ajuste de modo vídeo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "largeInd": {
      "id": "largeInd",
      "label": "MODO INDICADORES GRANDES",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "manual",
      "description": "Ajuste de modo indicadores grandes. Opciones de práctica; cobertura parcial.",
      "source": "manual"
    },
    "focusLever": {
      "id": "focusLever",
      "label": "AJUSTE DE LA PALANCA DE ENFOQUE",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de ajuste de la palanca de enfoque. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "qPhoto": {
      "id": "qPhoto",
      "label": "EDIT./GUARD. MENÚ RÁP. FOTO",
      "initial": "16",
      "options": [
        "4",
        "8",
        "12",
        "16"
      ],
      "rule": "",
      "description": "Ajuste de edit./guard. menú ráp. foto. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "qMovie": {
      "id": "qMovie",
      "label": "EDIT./GUARD. MENÚ RÁP. VÍDEO",
      "initial": "16",
      "options": [
        "4",
        "8",
        "12",
        "16"
      ],
      "rule": "",
      "description": "Ajuste de edit./guard. menú ráp. vídeo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "fn": {
      "id": "fn",
      "label": "AJUST. FUNC. (Fn)",
      "initial": "",
      "options": [
        "@fn1",
        "@fn2",
        "@fn3",
        "@fn4",
        "@fn5",
        "@fn6"
      ],
      "rule": "",
      "description": "Ajuste de ajust. func. (fn). Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "fn1": {
      "id": "fn1",
      "label": "Fn1",
      "initial": "NO",
      "options": [
        "ISO",
        "EQUILIBRIO BLANCO",
        "SIMULAC. PELÍCULA",
        "MODO AF",
        "FOTOMETRÍA",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de fn1. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "fn2": {
      "id": "fn2",
      "label": "Fn2",
      "initial": "NO",
      "options": [
        "ISO",
        "EQUILIBRIO BLANCO",
        "SIMULAC. PELÍCULA",
        "MODO AF",
        "FOTOMETRÍA",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de fn2. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "fn3": {
      "id": "fn3",
      "label": "Fn3",
      "initial": "NO",
      "options": [
        "ISO",
        "EQUILIBRIO BLANCO",
        "SIMULAC. PELÍCULA",
        "MODO AF",
        "FOTOMETRÍA",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de fn3. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "fn4": {
      "id": "fn4",
      "label": "Fn4",
      "initial": "NO",
      "options": [
        "ISO",
        "EQUILIBRIO BLANCO",
        "SIMULAC. PELÍCULA",
        "MODO AF",
        "FOTOMETRÍA",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de fn4. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "fn5": {
      "id": "fn5",
      "label": "Fn5",
      "initial": "NO",
      "options": [
        "ISO",
        "EQUILIBRIO BLANCO",
        "SIMULAC. PELÍCULA",
        "MODO AF",
        "FOTOMETRÍA",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de fn5. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "fn6": {
      "id": "fn6",
      "label": "Fn6",
      "initial": "NO",
      "options": [
        "ISO",
        "EQUILIBRIO BLANCO",
        "SIMULAC. PELÍCULA",
        "MODO AF",
        "FOTOMETRÍA",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de fn6. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "dials": {
      "id": "dials",
      "label": "AJ. DIAL COMANDOS",
      "initial": "",
      "options": [
        "@frontDial",
        "@rearDial"
      ],
      "rule": "",
      "description": "Ajuste de aj. dial comandos. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "frontDial": {
      "id": "frontDial",
      "label": "DIAL DELANTERO",
      "initial": "F;ISO",
      "options": [
        "F",
        "ISO",
        "S.S.",
        "COMP. EXP.",
        "NINGUNO"
      ],
      "rule": "",
      "description": "Ajuste de dial delantero. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "rearDial": {
      "id": "rearDial",
      "label": "DIAL TRASERO",
      "initial": "S.S.",
      "options": [
        "F",
        "ISO",
        "S.S.",
        "COMP. EXP.",
        "NINGUNO"
      ],
      "rule": "",
      "description": "Ajuste de dial trasero. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "ssDial": {
      "id": "ssDial",
      "label": "OPERACIÓN SS",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de operación ss. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "dialDirection": {
      "id": "dialDirection",
      "label": "DIRECCIÓN DE DIAL COMANDOS",
      "initial": "",
      "options": [
        "@frontDir",
        "@rearDir"
      ],
      "rule": "",
      "description": "Ajuste de dirección de dial comandos. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "frontDir": {
      "id": "frontDir",
      "label": "DIAL DE COMANDOS DELANTERO",
      "initial": "−→+",
      "options": [
        "−→+",
        "+→−"
      ],
      "rule": "",
      "description": "Ajuste de dial de comandos delantero. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "rearDir": {
      "id": "rearDir",
      "label": "DIAL DE COMANDOS TRASERO",
      "initial": "−→+",
      "options": [
        "−→+",
        "+→−"
      ],
      "rule": "",
      "description": "Ajuste de dial de comandos trasero. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "shutterAF": {
      "id": "shutterAF",
      "label": "OBTURADOR AF",
      "initial": "",
      "options": [
        "@shutterAFS",
        "@shutterAFC"
      ],
      "rule": "",
      "description": "Ajuste de obturador af. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "shutterAFS": {
      "id": "shutterAFS",
      "label": "AF-S",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de af-s. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "shutterAFC": {
      "id": "shutterAFC",
      "label": "AF-C",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de af-c. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "shutterAE": {
      "id": "shutterAE",
      "label": "OBTURADOR AE",
      "initial": "",
      "options": [
        "@shutterAES",
        "@shutterAEC"
      ],
      "rule": "",
      "description": "Ajuste de obturador ae. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "shutterAES": {
      "id": "shutterAES",
      "label": "AF-S/MF",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de af-s/mf. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "shutterAEC": {
      "id": "shutterAEC",
      "label": "AF-C",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de af-c. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "noLens": {
      "id": "noLens",
      "label": "DISPARAR SIN OBJETIVO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de disparar sin objetivo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "noCard": {
      "id": "noCard",
      "label": "DISPARO SIN TARJETA",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de disparo sin tarjeta. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "focusRing": {
      "id": "focusRing",
      "label": "ANILLO DE ENFOQUE",
      "initial": "HORARIO",
      "options": [
        "HORARIO",
        "ANTIHORARIO"
      ],
      "rule": "",
      "description": "Ajuste de anillo de enfoque. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "focusRingFn": {
      "id": "focusRingFn",
      "label": "FUNC. ANILLO DE ENFOQUE",
      "initial": "NO LINE.",
      "options": [
        "NO LINE.",
        "LINEAL"
      ],
      "rule": "",
      "description": "Ajuste de func. anillo de enfoque. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "aeLock": {
      "id": "aeLock",
      "label": "MODO BLOQ. AE/AF",
      "initial": "PULSAR",
      "options": [
        "PULSAR",
        "CONMUTAR"
      ],
      "rule": "",
      "description": "Ajuste de modo bloq. ae/af. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "awbLock": {
      "id": "awbLock",
      "label": "MODO BLOQUEO AWB",
      "initial": "PULSAR",
      "options": [
        "PULSAR",
        "CONMUTAR"
      ],
      "rule": "",
      "description": "Ajuste de modo bloqueo awb. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "expButton": {
      "id": "expButton",
      "label": "AJ. BOT. COMPENSACIÓN EXP.",
      "initial": "PULSAR",
      "options": [
        "PULSAR",
        "CONMUTAR"
      ],
      "rule": "",
      "description": "Ajuste de aj. bot. compensación exp.. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "autoOff": {
      "id": "autoOff",
      "label": "AUTODESCONEXIÓN",
      "initial": "NO",
      "options": [
        "5 MIN",
        "2 MIN",
        "1 MIN",
        "30 SEG",
        "15 SEG",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de autodesconexión. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "performance": {
      "id": "performance",
      "label": "RENDIMIENTO",
      "initial": "NORMAL",
      "options": [
        "NORMAL",
        "AUMENTAR",
        "ECONÓMICO"
      ],
      "rule": "",
      "description": "Ajuste de rendimiento. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "standby": {
      "id": "standby",
      "label": "MODO DE ESPERA DE DISPARO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de modo de espera de disparo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "eco": {
      "id": "eco",
      "label": "AHORRO AUTOMÁTICO ENERGÍA",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de ahorro automático energía. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "temp": {
      "id": "temp",
      "label": "TEMP. ALIM. DESACT. AUTOM.",
      "initial": "ESTÁNDAR",
      "options": [
        "ESTÁNDAR",
        "ALTA"
      ],
      "rule": "",
      "description": "Ajuste de temp. alim. desact. autom.. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "counter": {
      "id": "counter",
      "label": "CONTADOR",
      "initial": "SEGUIR",
      "options": [
        "SEGUIR",
        "RENOVAR"
      ],
      "rule": "",
      "description": "Ajuste de contador. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "fileName": {
      "id": "fileName",
      "label": "EDIT. NOM. ARCH.",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de edit. nom. arch.. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "slotMode": {
      "id": "slotMode",
      "label": "AJUSTE RANURA TARJETA",
      "initial": "SECUENCIAL",
      "options": [
        "SECUENCIAL",
        "COP SEG",
        "SEPARAR"
      ],
      "rule": "",
      "description": "Grabación secuencial, copia de seguridad o separación RAW/JPEG.",
      "source": "mixed"
    },
    "slot": {
      "id": "slot",
      "label": "SEL. RAN. (SECUENCIAL)",
      "initial": "2",
      "options": [
        "1",
        "2"
      ],
      "rule": "slot",
      "description": "Ajuste de sel. ran. (secuencial). Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "folder": {
      "id": "folder",
      "label": "SEL. CARPETA",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de sel. carpeta. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "copyright": {
      "id": "copyright",
      "label": "INFO. DE COPYRIGHT",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de info. de copyright. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "title": {
      "id": "title",
      "label": "TÍTULO PREDEFINIDO",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de título predefinido. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "iptc": {
      "id": "iptc",
      "label": "IPTC",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de iptc. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "pair": {
      "id": "pair",
      "label": "REGISTRO DE VINCULACIÓN",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de registro de vinculación. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "pairTarget": {
      "id": "pairTarget",
      "label": "SELECC. DESTINO EMPAREJ.",
      "initial": "SIN CONEXIÓN",
      "options": [],
      "rule": "",
      "description": "Ajuste de selecc. destino emparej.. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "pairDelete": {
      "id": "pairDelete",
      "label": "ELIM. REG. EMPAREJ.",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de elim. reg. emparej.. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "deviceList": {
      "id": "deviceList",
      "label": "LISTA DISPOSITIVOS Bluetooth",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de lista dispositivos bluetooth. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "bt": {
      "id": "bt",
      "label": "Bluetooth ACT./DES.",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de bluetooth act./des.. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "autoTransfer": {
      "id": "autoTransfer",
      "label": "COMANDO TRANSF. AUTOM. IMÁGENES",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de comando transf. autom. imágenes. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "locationSync": {
      "id": "locationSync",
      "label": "SINC. UBICACIÓN SMARTPHONE",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de sinc. ubicación smartphone. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "deviceName": {
      "id": "deviceName",
      "label": "NOMBRE",
      "initial": "FUJIFILM-GFX100II",
      "options": [],
      "rule": "",
      "description": "Ajuste de nombre. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "connectOff": {
      "id": "connectOff",
      "label": "CONECTAR MIENTRAS APAGADO",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de conectar mientras apagado. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "transferOff": {
      "id": "transferOff",
      "label": "TRANSF. IMÁGENES CON CÁMARA OFF",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de transf. imágenes con cámara off. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "phoneSize": {
      "id": "phoneSize",
      "label": "CAMB. TAMÑ. IM. SMARTPHONE",
      "initial": "ON XS",
      "options": [
        "ON XS",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de camb. tamñ. im. smartphone. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "wifiBand": {
      "id": "wifiBand",
      "label": "AJUSTE FREC. COMUNIC. INALÁMB.",
      "initial": "2.4 GHz",
      "options": [
        "2.4 GHz",
        "5 GHz"
      ],
      "rule": "",
      "description": "Ajuste de ajuste frec. comunic. inalámb.. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "fileType": {
      "id": "fileType",
      "label": "SELECCIONAR TIPO ARCHIVO",
      "initial": "JPEG",
      "options": [
        "JPEG",
        "RAW",
        "HEIF"
      ],
      "rule": "",
      "description": "Ajuste de seleccionar tipo archivo. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "hwInfo": {
      "id": "hwInfo",
      "label": "INFO. DEL HARDWARE",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de info. del hardware. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "netError": {
      "id": "netError",
      "label": "DESCRIPCIÓN DEL ERROR",
      "initial": "",
      "options": [],
      "rule": "",
      "description": "Ajuste de descripción del error. Acción pendiente de reproducir.",
      "source": "mixed"
    },
    "speed": {
      "id": "speed",
      "label": "VELOCIDAD OBTURACIÓN",
      "initial": "1/200",
      "options": [
        "1/30",
        "1/60",
        "1/125",
        "1/200",
        "1/250",
        "1/500",
        "1/1000",
        "1/2000",
        "1/4000"
      ],
      "rule": "",
      "description": "Ajuste de velocidad obturación. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "aperture": {
      "id": "aperture",
      "label": "ABERTURA",
      "initial": "F4",
      "options": [
        "F2",
        "F2.8",
        "F4",
        "F5.6",
        "F8",
        "F11",
        "F16",
        "F22"
      ],
      "rule": "lens",
      "description": "Ajuste de abertura. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "movieRes": {
      "id": "movieRes",
      "label": "TAMAÑO IMAGEN",
      "initial": "4K 16:9",
      "options": [
        "8K 17:9",
        "8K 16:9",
        "5.8K",
        "4K 17:9",
        "4K 16:9",
        "FHD 16:9"
      ],
      "rule": "",
      "description": "Ajuste de tamaño imagen. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "movieFps": {
      "id": "movieFps",
      "label": "VEL. FOTOGRAMAS",
      "initial": "25P",
      "options": [
        "23.98P",
        "24P",
        "25P",
        "29.97P",
        "50P",
        "59.94P"
      ],
      "rule": "",
      "description": "Ajuste de vel. fotogramas. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "movieRate": {
      "id": "movieRate",
      "label": "TASA BITS",
      "initial": "200Mbps",
      "options": [
        "50Mbps",
        "100Mbps",
        "200Mbps",
        "360Mbps",
        "720Mbps"
      ],
      "rule": "",
      "description": "Ajuste de tasa bits. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "movieCodec": {
      "id": "movieCodec",
      "label": "CÓDEC",
      "initial": "H.265",
      "options": [
        "H.264",
        "H.265",
        "ProRes 422 HQ",
        "ProRes 422",
        "ProRes 422 LT"
      ],
      "rule": "",
      "description": "Ajuste de códec. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "movieSlot": {
      "id": "movieSlot",
      "label": "DESTINO GRABACIÓN",
      "initial": "CFexpress",
      "options": [
        "CFexpress",
        "SD",
        "SSD USB"
      ],
      "rule": "",
      "description": "Ajuste de destino grabación. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "log": {
      "id": "log",
      "label": "GRABACIÓN F-Log/HLG",
      "initial": "SIMULAC. PELÍCULA",
      "options": [
        "SIMULAC. PELÍCULA",
        "F-Log",
        "F-Log2",
        "HLG"
      ],
      "rule": "",
      "description": "Ajuste de grabación f-log/hlg. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "hdmiInfo": {
      "id": "hdmiInfo",
      "label": "VISUALIZACIÓN INFO HDMI",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste de visualización info hdmi. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "hdmiRaw": {
      "id": "hdmiRaw",
      "label": "SALIDA RAW HDMI",
      "initial": "NO",
      "options": [
        "NO",
        "ATOMOS",
        "Blackmagic"
      ],
      "rule": "",
      "description": "Ajuste de salida raw hdmi. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "mHighlight": {
      "id": "mHighlight",
      "label": "REFLEJOS",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2"
      ],
      "rule": "",
      "description": "Ajuste de reflejos. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "mShadow": {
      "id": "mShadow",
      "label": "SOMBRAS",
      "initial": "0",
      "options": [
        "+4",
        "+3",
        "+2",
        "+1",
        "0",
        "-1",
        "-2"
      ],
      "rule": "",
      "description": "Ajuste de sombras. Opciones de práctica; cobertura parcial.",
      "source": "mixed"
    },
    "mLevel": {
      "id": "mLevel",
      "label": "AJUSTE NIVEL DE DATOS",
      "initial": "VÍDEO",
      "options": [
        "VÍDEO",
        "COMPLETO"
      ],
      "rule": "",
      "description": "Rango de niveles de salida del vídeo.",
      "source": "manual"
    },
    "mMeter": {
      "id": "mMeter",
      "label": "FOTOMETRÍA",
      "initial": "MULTI",
      "options": [
        "MULTI",
        "PONDERADA CENTRAL",
        "PUNTUAL",
        "PROMEDIO"
      ],
      "rule": "",
      "description": "Medición de exposición en vídeo.",
      "source": "manual"
    },
    "mFlicker": {
      "id": "mFlicker",
      "label": "AJ. VELOCIDAD OBTURADOR SIN PARPADEO",
      "initial": "NO",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Ajuste fino de obturación.",
      "source": "manual"
    },
    "mISO": {
      "id": "mISO",
      "label": "ISO",
      "initial": "800",
      "options": [
        "AUTO",
        "100",
        "200",
        "400",
        "800",
        "1600",
        "3200",
        "6400",
        "12800"
      ],
      "rule": "",
      "description": "Sensibilidad de vídeo; opciones parciales.",
      "source": "manual"
    },
    "waveform": {
      "id": "waveform",
      "label": "FORMA DE ONDA/VECTORS COPIO",
      "initial": "NO",
      "options": [
        "NO",
        "FORMA DE ONDA",
        "VECTORSCOPIO"
      ],
      "rule": "",
      "description": "Herramienta de análisis; no procesa señal real.",
      "source": "manual"
    },
    "recFrame": {
      "id": "recFrame",
      "label": "INDICADOR CUADRO GRAB.",
      "initial": "SÍ",
      "options": [
        "SÍ",
        "NO"
      ],
      "rule": "",
      "description": "Indicador de grabación.",
      "source": "manual"
    },
    "tally": {
      "id": "tally",
      "label": "LUZ INDICADORA",
      "initial": "NO",
      "options": [
        "NO",
        "DELANTERA",
        "TRASERA",
        "AMBAS"
      ],
      "rule": "",
      "description": "Testigos de grabación; opciones parciales.",
      "source": "manual"
    },
    "mAutoCustom": {
      "id": "mAutoCustom",
      "label": "AJUSTE PERSONAL DE ACTUALIZACIÓN AUTO.",
      "initial": "ACTIVAR",
      "options": [
        "ACTIVAR",
        "DESACTIVAR"
      ],
      "rule": "",
      "description": "Actualización de ajuste personalizado de vídeo.",
      "source": "manual"
    }
  },
  "photo": [
    {
      "icon": "I.Q.",
      "name": "AJUSTE DE CALIDAD DE LA IMAGEN",
      "pages": [
        [
          "size",
          "quality",
          "raw",
          "jpeg",
          "film",
          "mono",
          "grain",
          "chrome"
        ],
        [
          "blue",
          "skin",
          "dr",
          "drPriority",
          "wb",
          "tone",
          "color",
          "sharp"
        ],
        [
          "nr",
          "clarity",
          "longnr",
          "lmo",
          "space",
          "pixel",
          "custom",
          "autoCustom"
        ],
        [
          "adapter"
        ]
      ]
    },
    {
      "icon": "AF/MF",
      "name": "AJUSTE DE AF/MF",
      "pages": [
        [
          "area",
          "afMode",
          "zone",
          "allAF",
          "afc",
          "orient",
          "point",
          "loop"
        ],
        [
          "points",
          "preaf",
          "aflamp",
          "face",
          "subject",
          "afmf",
          "mf",
          "mfLink"
        ],
        [
          "checkFocus",
          "interlock",
          "instant",
          "dof",
          "priority",
          "limit",
          "touch"
        ]
      ]
    },
    {
      "icon": "▣",
      "name": "AJUSTE DE LOS MODOS DE DISPARO",
      "pages": [
        [
          "timer",
          "saveTimer",
          "timerLamp",
          "interval",
          "smooth",
          "intervalPriority",
          "aeb",
          "filmBracket"
        ],
        [
          "focusBracket",
          "meter",
          "shutter",
          "flicker",
          "flickerSS",
          "iso",
          "is",
          "crop35"
        ],
        [
          "fan"
        ]
      ]
    },
    {
      "icon": "ϟ",
      "name": "AJUSTE DEL FLASH",
      "pages": [
        [
          "flash",
          "redEye",
          "ttl",
          "led",
          "commander",
          "ch"
        ]
      ]
    },
    {
      "icon": "⚒",
      "name": "CONFIGURAR",
      "pages": [
        [
          "user",
          "sound",
          "screen",
          "buttons",
          "power",
          "saveData"
        ]
      ]
    },
    {
      "icon": "∿",
      "name": "AJUSTES DE RED/USB",
      "pages": [
        [
          "connectionEdit",
          "connection",
          "airplane",
          "bluetooth",
          "frameio",
          "ftp",
          "usbPower",
          "networkInfo"
        ],
        [
          "networkReset"
        ]
      ]
    },
    {
      "icon": "MY",
      "name": "MI MENÚ",
      "pages": [
        [
          "favorites"
        ]
      ]
    }
  ],
  "movie": [
    {
      "icon": "▣",
      "name": "AJUSTE DE VÍDEO",
      "pages": [
        [
          "movieList",
          "movieFormat",
          "movieMode",
          "highSpeed",
          "movieTimer",
          "movieCard",
          "hdmi",
          "movieCrop"
        ],
        [
          "log",
          "mLevel",
          "mMeter",
          "mFlicker",
          "movieIS",
          "movieBoost",
          "mISO",
          "zebra"
        ],
        [
          "zebraLevel",
          "waveform",
          "movieControl",
          "recFrame",
          "tally",
          "fan",
          "mAutoCustom"
        ]
      ]
    },
    {
      "icon": "I.Q.",
      "name": "AJUSTE DE CALIDAD DE LA IMAGEN",
      "pages": [
        [
          "mFilm",
          "mMono",
          "mDR",
          "mWB",
          "mTone",
          "mColor",
          "mSharp",
          "mNR"
        ],
        [
          "interNR",
          "pixel",
          "logPriority",
          "mPeripheral",
          "adapter"
        ]
      ]
    },
    {
      "icon": "AF/MF",
      "name": "AJUSTE DE AF/MF",
      "pages": [
        [
          "mArea",
          "mAF",
          "mAFspeed",
          "mAFtrack"
        ]
      ]
    },
    {
      "icon": "♫",
      "name": "AJUSTE DE AUDIO",
      "pages": [
        [
          "mic",
          "externalMic",
          "limiter",
          "wind",
          "lowcut",
          "headphone"
        ]
      ]
    },
    {
      "icon": "TC",
      "name": "AJUSTE DE CÓDIGO DE TIEMPO",
      "pages": [
        [
          "tcDisplay",
          "tcStart",
          "tcRun",
          "tcDrop",
          "tcHDMI"
        ]
      ]
    },
    {
      "icon": "⚒",
      "name": "CONFIGURAR",
      "pages": [
        [
          "user",
          "sound",
          "screen",
          "buttons",
          "power",
          "saveData"
        ]
      ]
    },
    {
      "icon": "∿",
      "name": "AJUSTES DE RED/USB",
      "pages": [
        [
          "connectionEdit",
          "connection",
          "airplane",
          "bluetooth",
          "frameio",
          "ftp",
          "usbPower",
          "networkInfo"
        ],
        [
          "networkReset"
        ]
      ]
    },
    {
      "icon": "MY",
      "name": "MI MENÚ",
      "pages": [
        [
          "favorites"
        ]
      ]
    }
  ]
};
