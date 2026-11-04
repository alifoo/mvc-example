// banco de dados em memoria
// operacoes nesse banco
//

import { Task } from "./Task";

class TaskModel {
  private tasks: Task[] = [
    { id: 1, title: "Task 1", done: false },
    { id: 2, title: "Task 2", done: true },
  ];

  findAll(): Task[] {
    return this.tasks;
  }
}

// singleton
export const taskModel = new TaskModel();
