export interface UserSession {
  statusCode: number;
  idToken: string;
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  refreshExpiresIn: number;
  refreshToken: string;
  scope: string;
  sessionState: string;
  error: null;
  errorDescription: null;
  headers: {
    'Referrer-Policy': string;
    'X-Frame-Options': string;
    'Strict-Transport-Security': string;
    'Cache-Control': string;
    'X-Content-Type-Options': string;
    'Set-Cookie': string;
    Pragma: string;
    'Content-Length': string;
    'X-XSS-Protection': string;
    Date: string;
    'Content-Type': string;
  };
}

export interface UserSessionResponse {
  status: number;
  body: UserSession;
}
