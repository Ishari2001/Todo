

export default function TaskItem({ task, onToggle }) {
  return (
    <li className={`task-item ${task.done ? 'done' : ''}`}>
      <span>{task.text}</span>
      <button onClick={onToggle}>{task.done ? 'Undo' : 'Done'}</button>
      <button >Edit</button>
    </li>
  );
}
