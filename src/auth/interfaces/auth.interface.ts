export interface JwtPayload {
  email: string;
  sub: string;
  roles: string[];
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    name: string;
    roles: string[];
  };
}
