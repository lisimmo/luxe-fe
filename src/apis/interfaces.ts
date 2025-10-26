export interface ApiResponse<T> {
    data: T,
    message: string
    pagination?: IPagination
}

export interface IPagination {
    itemsCount: number,
    nextPage: number,
    page: number,
    pageCount: number,
    limit: number,
}
