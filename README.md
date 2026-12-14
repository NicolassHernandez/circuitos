# Teoría de circuitos eléctricos · Erratas

**Nicolás Hernández Alegría · Primera edición, 2026**

[Consultar las correcciones y comunicar una errata](https://nicolasshernandez.github.io/circuitos/) · [Ver los avisos públicos](https://github.com/NicolassHernandez/circuitos/issues)

Para informar de una posible errata, indica el número impreso de la página, la referencia y el problema. Puedes proponer una corrección. Evita incluir datos personales o páginas completas del libro.

## Mantenimiento de la primera edición

Los avisos de GitHub Issues no se incorporan automáticamente al libro ni a la lista de correcciones. Una vez comprobado el aviso, el autor puede publicar la corrección.

1. Abre [erratas.json](erratas.json) y añade un objeto dentro de los corchetes. Separa los objetos con comas. Usa las claves de abajo y reemplaza su contenido.
2. Guarda el cambio en la rama `main`. GitHub Pages sirve el sitio desde la raíz de esa rama.
3. Comprueba la página publicada y cierra el aviso correspondiente en GitHub. Conserva las correcciones anteriores para los lectores de la misma edición.

```json
{
  "pagina": "Número de página impreso",
  "referencia": "Ecuación, figura, ejercicio o párrafo",
  "dice": "Fragmento original",
  "debeDecir": "Texto o expresión corregida"
}
```

Usa texto simple y símbolos Unicode para que las correcciones también se lean sin bibliotecas externas. Si no hay correcciones, el archivo contiene únicamente `[]`.

La dirección del sitio está impresa en el libro. Conviene conservar el nombre del repositorio y la ruta pública.
