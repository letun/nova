export interface ButtonAttributes {
  text?: string;
  href?: string;
}

export interface ButtonSaveAttributes extends ButtonAttributes {
  className?: string;
}

export interface ButtonEditAttributes {
  parentAttributeName?: string;
  arrayKey?: string | number;
  attributeName?: string;
  hrefAttributeName?: string;
  className?: string;
  placeholder?: string;
}
