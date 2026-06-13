export interface TextAttributes {
  text?: string;
}

export interface TextSaveAttributes extends TextAttributes {
  className?: string;
}

export interface TextEditAttributes {
  attributeName?: string;
  arrayKey?: string | number;
  parentAttributeName?: string;
  className?: string;
  placeholder?: string;
  isSelected?: boolean;
}
