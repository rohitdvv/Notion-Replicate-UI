
# Notion Kanban Replication (Prototype)

This prototype focuses on replicating the **layout fidelity** and **interaction quality** of a Notion Board view.

## 🚀 Built With
- **React (v18)** + **TypeScript**
- **Tailwind CSS** (for precise design tokens matching Notion)
- **Native HTML5 Drag and Drop API** (lightweight for prototype performance)
- **Lucide-React** for iconography

## ✨ Key Interactions & Visuals
1.  **Typography & Spacing**: Used `Inter` as the primary font with Notion's specific text color `#37352f`. Spacing follows an 8px/4px logic to mirror the dense but clear Notion layout.
2.  **Card States**: 
    - Smooth hover transitions with border color shifts and shadow depth.
    - Active "Dragging" state with reduced opacity and cursor change.
    - Placeholder cards for "New" items.
3.  **Column Features**: Group headers with status colors and task counts.
4.  **Drag and Drop**: Cross-column movement logic implemented with status-based state updates.

## 🛠 Tradeoffs & Limitations
- **State Management**: Used local React state (`useState`) instead of a robust library (Zustand/Redux). In a production environment, I'd use a normalized store to handle complex task updates.
- **DND Library**: Opted for Native Drag and Drop to avoid bundle overhead for a single-view prototype. For a production app with nested reordering, `@dnd-kit` would be preferred for better accessibility and touch support.
- **Persistence**: State resets on refresh. 
- **Modals**: Clicking a card doesn't open a full detail view, as the focus was on the board's high-level interactions.

## 🤖 AI Assistance
AI was utilized to:
- Generate initial component scaffolding.
- Extract precise color codes and spacing values from the Notion visual design system.
- Refine the TypeScript interfaces for the Kanban data model.
