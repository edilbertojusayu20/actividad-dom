# Prácticas de DOM y eventos en JavaScript

> Este repositorio también contiene tres páginas web completas para practicar la estructura básica de HTML y CSS. Empieza por `proyectos-basicos/README.md`.

## 1. Descripción y objetivo
Quince ejercicios independientes para practicar eventos del DOM y actualizar la página con HTML, CSS y JavaScript.

## 2. Versión y tecnologías
HTML5 estructura las interfaces; CSS3 presenta los controles; JavaScript del navegador agrega eventos, valida y actualiza el DOM. No hay backend ni dependencias.

## 3. Requisitos e instalación
Se requiere un navegador moderno. Abre esta carpeta en VS Code y luego el `index.html` de cualquier carpeta `ejercicio-01` a `ejercicio-15` en el navegador. Live Server es opcional.

## 4. Datos de ejemplo
No hay cuentas ni datos persistentes. Se pueden probar los ejemplos del enunciado, como María, 70 kg y 1.75 m.

## 5. Estructura
Cada carpeta numerada contiene `index.html` (interfaz), `css/estilos.css` (presentación) y `js/app.js` (comportamiento). El README sirve como índice y guía.

- 01: saludo personalizado.
- 02: contador de clics.
- 03: vista previa de texto.
- 04: cambiador de color.
- 05: mensaje al presionar Enter.
- 06: calculadora de IMC.
- 07: verificador de contraseña.
- 08: lista de compras.
- 09: tarjeta de perfil en vivo.
- 10: semáforo interactivo.
- 11: formulario de registro.
- 12: generador de tabla.
- 13: galería de imágenes.
- 14: calculadora de presupuesto.
- 15: gestor de tareas.

## 6. Flujo de la aplicación
El navegador carga el HTML elegido, aplica su hoja CSS y ejecuta el JavaScript con `defer`. El archivo de lógica busca controles, registra eventos y, ante escritura, clic, selección o envío, valida los valores cuando es necesario y actualiza el DOM. No se guarda el estado al recargar.

## 7. Funciones y módulos principales
Cada `app.js` es un módulo pequeño ligado a los elementos de su HTML. El ejercicio 02 usa `actualizarContador()` para actualizar el valor y el color. El 14 usa `actualizarResumen()` para recalcular el resumen. El 15 usa `mostrarTareas()` para reconstruir la lista y `actualizarPendientes()` para contar las tareas pendientes. Los demás manejadores leen controles y actualizan el contenido o las clases correspondientes; no requieren valores de retorno.

## 8. Reglas y validaciones
- 01: exige nombre no vacío.
- 02: suma clics, reinicia a cero y colorea desde 10.
- 03: refleja también los borrados.
- 04: solo cambia el fondo por color elegido.
- 05: Enter muestra una tarea no vacía y limpia el campo.
- 06: exige peso y estatura numéricos positivos; presenta dos decimales (70 y 1.75 dan 22.86).
- 07: menos de 6 corta, 6–9 aceptable y 10 o más fuerte.
- 08: rechaza producto vacío y conserva los anteriores.
- 09: mantiene textos de ejemplo mientras los campos están vacíos; usa URL válida para la foto.
- 10: enciende solo la luz seleccionada y muestra Detente, Precaución o Puedes avanzar.
- 11: requiere nombre, correo con @ y edad mínima de 18.
- 12: requiere número y genera productos del 1 al 10, reemplazando la tabla previa.
- 13: cambia imagen/título y resalta miniatura activa.
- 14: presupuesto y gasto no negativos; saldo negativo se muestra en rojo con aviso.
- 15: requiere tarea, conserva prioridad y deja visible la tarea completada.

## 9. Errores y estados
Los mensajes se muestran dentro de la página. Los errores del registro aparecen junto a cada campo. Colores, contador, miniatura activa, luces, saldo y tachado hacen visibles los estados.

## 10. Flujo de Git
El enunciado adjunto no define Jira, claves, ramas, commits ni plantilla de Pull Request. Cuando el docente entregue esas claves e instrucciones, se pueden usar para crear las ramas y commits correspondientes; aquí no se inventan.

## 11. Pruebas manuales
Probar cada caso normal y su límite: dejar campos vacíos; contador en 9/10; borrar texto; probar las cuatro opciones; pulsar una tecla distinta a Enter; IMC con cero o sin dato; contraseña de longitudes 5, 6, 9 y 10; producto vacío; URL mal formada; cambiar las tres luces; registro incompleto, correo sin @ y menor de edad; tabla vacía y luego dos números; seleccionar las miniaturas; exceder el presupuesto; y completar tareas de distintas prioridades.

## 12. Mejoras posibles
El enunciado sugiere filtros, eliminación y mensajes al pasar el cursor en el gestor de tareas. También propone mostrar la tabla como tabla HTML, que ya está implementado.

