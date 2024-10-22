type ImageType = {
    url: string;
    alternativeText: string;
    width: number;
    height: number;
};

type Meta = {
    current_page: number;
    from: number;
    last_page: number;
    path: string;
    per_page: number;
    to: number;
    total: number;
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
}