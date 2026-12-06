// The two notes the board starts with. type is 'note' (text) or 'list' (to-do list).
export const INITIAL_NOTES = [
  {
    id: 1,
    type: 'note',
    color: 'yellow',
    title: 'What good is writing anyway?',
    font: 'Halant, serif',
    body: 'Several surveys conducted in 2024 and 2025 revealed that a significant majority of students are using AI in their studies. A global survey by the Digital Education Council found that 86% of students use AI in their studies, with 54% using it weekly and nearly one in four using it daily.\nStudents are using a variety of AI tools to support their studies, with ChatGPT emerging as the most popular, followed by Grammarly and Microsoft Copilot.',
  },
  {
    id: 2,
    type: 'list',
    color: 'blue',
    title: '2026 BUCKET LIST',
    items: [
      { id: 1, text: 'Watch the sunrise', done: false },
      { id: 2, text: 'Watch the sunset at the beach', done: false },
      { id: 3, text: 'Try a new restaurant', done: false },
      { id: 4, text: "Try a food I've never had", done: false },
    ],
  },
]
