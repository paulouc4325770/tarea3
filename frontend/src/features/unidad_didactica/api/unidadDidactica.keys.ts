export const unidadDidacticaKeys = {
    all: ["unidadDidactica"] as const,
    list: () => [...unidadDidacticaKeys.all, "list"] as const,
    detail: (id: number) => [...unidadDidacticaKeys.all, "detail", id] as const,
};
