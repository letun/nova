import { FC } from 'react';

import { SectionSaveAttributes } from './types.ts';

import classNames from 'classnames';

export const SectionSave: FC<SectionSaveAttributes> = ({
  children,
  className,
  background,
}) => {
  const backgroundClass = background ? `bg-${background}` : '';

  return (
    <section
      className={classNames('section', backgroundClass, className)}
      data-background={background ? background : 'white'}
    >
      {children}
    </section>
  );
};
