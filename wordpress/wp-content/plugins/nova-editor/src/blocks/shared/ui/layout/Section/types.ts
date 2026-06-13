import { ReactNode } from "react";

export interface SectionAttributes {
    background?: string;
}

export interface SectionSaveAttributes extends SectionAttributes {
    children?: ReactNode;
    className?: string;
}

export interface SectionEditAttributes extends 
    SectionSaveAttributes {}
