import { RichText } from '@wordpress/block-editor';

import classNames from 'classnames';

import { TextEditAttributes } from './types.ts';

import { useBlockContext } from '@shared/context/BlockContext.tsx';
import { useBlockAttribute } from '@shared/hooks/useBlockAttribute.ts';

export const TextEdit = ({
  parentAttributeName = '',
  attributeName = '',
  arrayKey,
  placeholder = 'Add text...',
  className,
}: TextEditAttributes) => {
  const {
    value: text,
    setValue: setText,
    componentId,
  } = useBlockAttribute({
    name: attributeName,
    key: arrayKey,
    parentName: parentAttributeName,
  });

  const { setSelectedComponent } = useBlockContext();

  return (
    <RichText
      identifier={componentId}
      tagName="div"
      multiline="p"
      value={text || '<p></p>'}
      onChange={setText}
      onFocus={() => setSelectedComponent(attributeName)}
      placeholder={placeholder}
      allowedFormats={['core/bold', 'core/italic', 'core/link']}
      className={classNames('nova-content', className)}
    />
  );
};
