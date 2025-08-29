export interface Movie {
    id: number;
    title: string;
    description: string;
    duration_mins:number;
    language: string;
    release_date: Date;
    genre: string;
    rating: number;
    created_at: Date;
    updated_at: Date
}