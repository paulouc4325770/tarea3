export const sesionKeys = {
    all: ["sesiones"] as const,
    list: () => [...sesionKeys.all, "list"] as const,
    detail: (id: number) => [...sesionKeys.all, "detail", id] as const,
};
