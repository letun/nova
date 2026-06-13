import { FC } from 'react';

import { ImageSaveAttributes } from './types.ts';

const Image: FC<ImageSaveAttributes> = ({
  src,
  alt,
  width,
  height,
  className,
}) => {
  return (
    <img
      src={!src ? '/src/images/Hero/584x265.png' : src}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
};

export default Image;
