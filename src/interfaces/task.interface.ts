export interface ITask {
    id?: number;
    title: string;
    description?: string;
    status?: 'pending' | 'in_progress' | 'completed';
    priority?: 'low' | 'medium' | 'high';
    due_date?: Date;
    created_by: number;
    assigned_to?: number;
    created_at?: Date;
    updated_at?: Date;
}

export interface ITaskInput {
    title: string;
    description?: string;
    status?: string;
    priority?: string;
    due_date?: Date;
    assigned_to?: number;
}