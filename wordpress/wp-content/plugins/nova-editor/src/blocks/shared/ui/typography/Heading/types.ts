export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingAttributes {
  title?: string;
  titleLevel?: number;
}

export interface HeadingSaveAttributes extends HeadingAttributes {
  className?: string;
}

export interface HeadingEditAttributes {
  attributeName?: string;
  levelAttributeName?: string;
  allowedLevels?: HeadingLevel[];
  className?: string;
  arrayKey?: string | number;
  placeholder?: string;
}
