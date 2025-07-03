export class Api {
    private baseUrl: string;

    constructor(baseUrl?: string) {
        if (baseUrl) {
            this.baseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

            return;
        }

        if (process.env.NEXT_PUBLIC_API_BASE_URL) {
            const envUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
            this.baseUrl = envUrl.endsWith('/') ? envUrl : `${envUrl}/`;

            return;
        }

        throw new Error("Base URL is not defined. Please provide a base URL or set NEXT_PUBLIC_API_BASE_URL in your environment variables.");
    }

    public async post<T, R>(endpoint: string, data: T): Promise<R> {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json() as Promise<R>;
    }

    public async get<R>(endpoint: string): Promise<R> {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json() as Promise<R>;
    }

    public async delete<T>(endpoint: string, options?: { body?: T }): Promise<void> {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: options?.body ? JSON.stringify(options.body) : undefined,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    }
}

export default new Api();