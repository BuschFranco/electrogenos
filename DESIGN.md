---
name: Electrógenos
description: Servicio técnico de grupos electrógenos; hormigón, bastidor negro y naranja de cabina.
colors:
  concrete: "#e6e8e7"
  ink: "#14181b"
  slate: "#465055"
  mist: "#c3cbce"
  orange: "#f28a17"
  orange-hot: "#ffa033"
  rule: "#a9b1b2"
typography:
  display:
    fontFamily: "Archivo, Segoe UI, sans-serif"
    fontSize: "clamp(2.25rem, 1.3rem + 3.6vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, Segoe UI, sans-serif"
    fontSize: "clamp(1.875rem, 1.3rem + 2.3vw, 3.375rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Archivo, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "3px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1.6rem"
  button-primary-hover:
    backgroundColor: "{colors.orange-hot}"
---

# Design System: Electrógenos

## Overview

**Norte: la sala de máquinas.** Una empresa técnica seria. La foto del equipo abre la página y su color ordena todo lo demás. Nada de formularios en la portada, ni tarjetas, ni adornos.

## Colors

- **Naranja:** el de la cabina. Va en el botón principal, en la señal del grupo y como fondo entero de la visita técnica. Texto siempre en tinta.
- **Tinta:** fondos oscuros y texto. **Hormigón:** fondo claro.
- **Pizarra** para texto secundario sobre claro; **niebla** para el mismo uso sobre tinta.

## Typography

Una sola familia variable, Archivo, alojada en el proyecto. Títulos con ancho expandido (118%); texto en ancho normal. Sin etiquetas pequeñas encima de los títulos.

## Layout

Contenedor de 78rem. Secciones a sangre que alternan foto, claro, oscuro y naranja. Más espacio arriba de un título que debajo. En celular, una columna y botón fijo de WhatsApp.

## Elevation & Depth

Sin sombras. La profundidad la dan las fotos y los cambios de fondo.

## Shapes

Esquinas de 3px. Líneas de 1px para listas; de 3px solo sobre el naranja.

## Components

- **Botón principal:** abre WhatsApp y nombra la acción. Uno por vista.
- **Enlace de servicio:** subrayado naranja de 3px.
- **El corte:** la onda de la red se corta, la foto se apaga y vuelve con la onda naranja. Se reproduce una vez; con movimiento reducido queda en su estado final. Es la única animación de la página.

## Do's and Don'ts

- **Sí:** fotos de equipos y manos trabajando, grandes y nítidas.
- **Sí:** decir que la visita se cobra cerca del botón principal.
- **No:** logos de terceros visibles, cifras o marcas sin confirmar.
- **No:** iconos genéricos en tarjetas, degradados en texto, cuestionarios.
