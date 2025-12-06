export interface ILoginCredentials {
    email: string;
    password: string;
}

export interface IRegisterData {
    name: string;
    email: string;
    password: string;
}

export interface ITokenPayload {
    userId: number;
    email: string;
    role: string;
}

export interface IAuthResponse {
    user: {
        id: number;
        name: string;
        email: string;
        role: string;
    };
    token: string;
}