export interface IUser {
    id?: number;
    name: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
    is_active?: boolean;
    created_at?: Date;
    updated_at?: Date;
}

export interface IUserResponse {
    id: number;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
    created_at: Date;
}