import { FC, ElementType } from 'react';
import { HeadingSaveAttributes } from './types.ts';

const Heading: FC<HeadingSaveAttributes> = ({
  title,
  titleLevel,
  className,
}) => {
  const Tag = `h${titleLevel}` as ElementType;

  return <Tag className={className}>{title}</Tag>;
};

export default Heading;
