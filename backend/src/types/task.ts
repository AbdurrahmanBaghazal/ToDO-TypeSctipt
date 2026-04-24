export interface TaskBody {
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  completed?: boolean;
}

export interface TaskUpdateBody {
  title?: string;
  description?: string;
  start_date?: string;
  end_date?: string;
  completed?: boolean;
}
