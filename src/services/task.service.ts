import { pool } from "../config/database";
import { ITask, ITaskInput } from "../interfaces/task.interface";

export class TaskService {
    async createTask(userId: number, taskData: ITaskInput): Promise<ITask> {
        const { title, description, status, priority, due_date, assigned_to } = taskData;

        const query = `
        INSERT INTO tasks (title, description, status, priority, due_date, created_by, assigned_to) VALUES($1, $2, $3, $4, $5, $6, $7) RETURNING *
        `;
        const values = [title, description, status || 'pending', priority || 'medium', due_date, userId, assigned_to];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    async getAllTask(userId: number, role: string): Promise<ITask[]> {
        let query = `
        SELECT t.*,
            u1.name as creator_name,
            u2.name as assignee_name,
        FROM tasks t
        LEFT JOIN users u1 ON t.created_by = u1.id
        LEFT JOIN users u2 ON t.assigned_to = u2.id
        `;

        // User can only see their own tasks, admins can see all
        if(role !== 'admin'){
            query += `WHERE t.created_by = $1 OR t.assigned_to = $1`;
            const result = await pool.query(query,[userId]);
            return result.rows;
        }

        const result = await pool.query(query);
        return result.rows;
    }

    async getTaskById(taskId: number, userId: number, role: string): Promise<ITask | null> {
        let query = `
        SELECT t.* 
            u1.name as creator_name,
            u2.name as assignee_name,
        FROM task t
        LEFT JOIN users u1 ON t.created_by = u1.id
        LEFT JOIN users u2 ON t.assined_to = u2.id
        WHERE t.id = $1
        `;

        if(role !== 'admin'){
            query += `AND (t.created_by = $2 OR t.assigned_to = $2)`;
            const result = await pool.query(query, [taskId, userId]);
            return result.rows[0] || null;
        }

        const result = await pool.query(query, [taskId]);
        return result.rows[0] || null;
    }

    async updateTask(taskId: number, userId: number, role: string, taskData: ITaskInput): Promise<ITask | null> {
        //Check ownership
        const task = await this.getTaskById(taskId, userId, role);
        if(!task){
            throw new Error('Task not found or you do not have permission');
        }
        const { title, description, status, priority, due_date, assigned_to} = taskData;
        const query = `
        UPDATE tasks
        SET title = COALESCE($1, title),
            description = COALESCE($2, description),
            status = COALESCE($3, status),
            priority = COALESCE($4, priority),
            due_date = COALESCE($5, due_date),
            assigned_to = COALESCE($6, assigned_to),
            updated_at = NOW()
        WHERE id = $7
        RETURNING *
        `;
        const values = [title, description, status, priority, due_date, assigned_to, taskId];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    async deleteTask(taskId: number, userId: number, role: string): Promise<boolean> {
        let query = 'DELETE FROM task WHERE id = $1';
        const values: any[] = [taskId];

        // Only creator or admin can delete
        if(role !== 'admin'){
            query += 'AND created_by = $2';
            values.push(userId);
        }

        const result = await pool.query(query, values);
        return result.rowCount !== null && result.rowCount > 0;
    }

}