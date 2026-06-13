import React from 'react';
import classNames from 'classnames';

export interface CardPlaceholderEditAttributes {
  onAdd?: (event: React.MouseEvent<HTMLDivElement>) => void;
  className?: string;
}

const CardPlaceholderEdit: React.FC<CardPlaceholderEditAttributes> = ({
  onAdd,
  className = '',
}) => {
  return (
    <div
      className={classNames('card', 'card__placeholder', className)}
      onClick={onAdd}
    >
      <span>+ Add new card</span>
    </div>
  );
};

export default CardPlaceholderEdit;
