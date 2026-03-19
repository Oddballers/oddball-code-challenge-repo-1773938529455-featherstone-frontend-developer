const initialItems = [
  {
    id: 1,
    title: 'Refactor dashboard widgets',
    status: 'todo',
    priority: 'high',
    assignee: 'Danielle',
    dueDate: '2026-04-01'
  },
  {
    id: 2,
    title: 'Implement profile settings form',
    status: 'in-progress',
    priority: 'medium',
    assignee: 'Alex',
    dueDate: '2026-04-04'
  },
  {
    id: 3,
    title: 'Polish table loading states',
    status: 'done',
    priority: 'low',
    assignee: 'Sam',
    dueDate: '2026-03-28'
  }
];

function cloneItems() {
  return initialItems.map((item) => ({ ...item }));
}

module.exports = {
  cloneItems
};
