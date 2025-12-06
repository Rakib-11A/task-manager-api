import { pool } from "../config/database";
import {IRegisterData, IAuthResponse, ILoginCredentials } from "../interfaces/auth.interface";
import { JwtUtil } from "../utils/jwt.utils";
import { PasswrodUtils } from "../utils/password.util";

export class AuthService {
    async register(data: IRegisterData): Promise<IAuthResponse> {
        const { name, email, password } = data;

        // Check if user exists
        const existsUser = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if(existsUser.rows.length > 0) {
            throw new Error('User already exists with this email')
        }

        // Hash Password
        const hasshedPassword = await PasswrodUtils.hash(password);

        // Create user
        const query = 'INSERT INTO users (name, email, password) VALUES($1, $2, $3) RETURNING *';
        const values = [ name, email, hasshedPassword ]
        const result = await pool.query(query, values);
        const user = result.rows[0];

        // Genereate Token
        const token = JwtUtil.generateToken({
            userId: user.id,
            email: user.email,
            role: user.role,
        });

        return {user, token};
    }

    async login(credientials: ILoginCredentials): Promise<IAuthResponse> {
        const { email, password} = credientials;

        //Find user
        const result = await pool.query('SELECT * FROM users WHERE email = $1 AND is_active = true', [email]);
        if(result.rows.length === 0){
            throw new Error('Invalid email or password');
        }

        const user = result.rows[0];

        // Verify password
        const isPasswordValid = await PasswrodUtils.compare(password, user.password);

        if(!isPasswordValid){
            throw new Error('Invalid email or password');
        }

        // Generate token
        const token = JwtUtil.generateToken({
            userId: user.id,
            email: user.email,
            role: user.role,
        });

        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
            token,
        }
    }
}