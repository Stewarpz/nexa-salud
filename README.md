# NEXA Salud - Prototipo Web Multi-página Commercial Prototype

**NEXA Salud** ("Atención que se siente cercana") es un prototipo web comercial completo y navegable para clínicas de medicina general, odontología avanzada y medicina estética en Colombia y Latinoamérica.

---

## 🚀 Cómo Ejecutar el Proyecto Localmente

1. Navega a la carpeta del proyecto:
   ```bash
   cd "C:\Users\ESTIVEN CALLE\.gemini\antigravity\scratch\nexa-salud"
   ```

2. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

3. Abre en tu navegador la dirección indicada (usualmente `http://localhost:5173`).

---

## 🔄 Conmutación de Verticales Clínicas (Feature Flags)

Puedes alternar la propuesta comercial del sitio entre 3 enfoques clínicos en cualquier momento desde la barra superior de utilidad en el Header o en el Footer:

- **Clínica General & Especialidades**
- **Odontología Avanzada**
- **Medicina Estética & Cuidado**

---

## 🛠️ Estructura del Código y Recursos

- `src/data/mockData.ts`: Fixtures de servicios, especialistas, sedes, artículos y preguntas frecuentes.
- `src/context/AppContext.tsx`: Estado global de vertical activa, borrador de reserva, modal de búsqueda y chatbot.
- `public/assets/`: Contiene los recursos fotográficos y gráficos locales reutilizados.

---

## ⚖️ Licencia & Términos de Demostración

Este prototipo es comercial y reutilizable. Los nombres de médicos, reseñas, sedes y números telefónicos son de carácter estrictamente demostrativo para pruebas de concepto UX/UI.
