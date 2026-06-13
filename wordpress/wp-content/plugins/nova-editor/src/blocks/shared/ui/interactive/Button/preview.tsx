import { FC } from 'react';
import classNames from 'classnames';

import { ButtonSaveAttributes } from './types.ts';

const Button: FC<ButtonSaveAttributes> = ({ text, href, className }) => {
  return (
    <a href={href} className={classNames('btn', className)}>
      {text}
    </a>
  );
};

export default Button;
