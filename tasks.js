export function addTask(tasks, title) {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    throw new Error("Task title cannot be empty");
  }
  return [...tasks, { id: Date.now(), title: cleanTitle, completed: false }];
}
