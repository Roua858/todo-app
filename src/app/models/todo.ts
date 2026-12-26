// III-4 : l'interface todo = la forme d'une tâche
export interface Todo {
  id: number;
  name: string;
  description: string;
  creation_date: Date | string;   // le JSON envoie les dates sous forme de texte
  end_date: Date | string;
  done: boolean;
}

// Ce que les formulaires envoient : le reste (id, creation_date) est rempli par le back
export type TodoForm = Pick<Todo, 'name' | 'description' | 'end_date' | 'done'>;
