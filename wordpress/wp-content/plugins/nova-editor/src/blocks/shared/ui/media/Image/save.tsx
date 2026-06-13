import { FC } from 'react';

import { ImageSaveAttributes } from './types.ts';

export const ImageSave: FC<ImageSaveAttributes> = ({
  id,
  src,
  alt,
  width,
  height,
  className,
}) => {
  return (
    <img
      src={
        !src
          ? '/wp-content/plugins/nova-editor/src/images/Hero/584x265.png'
          : src
      }
      data-imageId={id}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
};
