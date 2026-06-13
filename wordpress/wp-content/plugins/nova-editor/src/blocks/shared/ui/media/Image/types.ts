export interface ImageAttributes {
    id?: number;
    src?: string;
    alt?: string;
    width?: string;
    height?: string;
}

export interface ImageSaveAttributes extends ImageAttributes {
    className?: string;
}

export interface ImageEditAttributes {
    idAttributeName?: string;
    srcAttributeName?: string;
    altAttributeName?: string;
    widthAttributeName?: string;
    heightAttributeName?: string;
    className?: string;
    arrayKey?: string | number;
}
