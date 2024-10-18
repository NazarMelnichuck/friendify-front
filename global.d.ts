type ImageType = {
    url: string;
    alternativeText: string;
    width: number;
    height: number;
};

type MetaType = {
    pagination: {
        page: number;
        pageCount: number;
        pageSize: number;
        total: number;
    }
}