import React from 'react';

export interface CardRemoveAttributes {
  onRemove?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

const CardRemoveEdit: React.FC<CardRemoveAttributes> = ({
  onRemove,
  className = '',
}) => {
  // const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  //   e.preventDefault();
  //   e.stopPropagation();
  //   onClick?.(e);
  // };

  return (
    <button type="button" className={className} onClick={onRemove}>
      <span>×</span>
    </button>
  );
};

export default CardRemoveEdit;
