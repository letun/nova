import { FC, useState } from 'react';
import classnames from 'classnames';
import { RichText, BlockControls } from '@wordpress/block-editor';
import {
  ToolbarGroup,
  ToolbarButton,
  Popover,
  TextControl,
} from '@wordpress/components';
import { link } from '@wordpress/icons';

import { ButtonEditAttributes } from './types.ts';

import { useBlockContext } from '@shared/context/BlockContext.tsx';
import { useBlockAttribute } from '@shared/hooks/useBlockAttribute.ts';

export const ButtonEdit: FC<ButtonEditAttributes> = ({
  parentAttributeName = '',
  attributeName = '',
  hrefAttributeName = '',
  arrayKey,
  placeholder = 'Main button...',
  className,
}) => {
  const {
    value: text,
    setValue: setText,
    componentId,
  } = useBlockAttribute({
    name: attributeName,
    key: arrayKey,
    parentName: parentAttributeName,
  });

  const { value: href, setValue: setHref } = useBlockAttribute({
    name: hrefAttributeName,
    key: arrayKey,
    parentName: parentAttributeName,
  });

  const { setSelectedComponent, isComponentSelected } = useBlockContext();

  const [isURLInputVisible, setIsURLInputVisible] = useState(false);

  const toggleURLInput = () => {
    setIsURLInputVisible(!isURLInputVisible);
  };

  console.log(
    'ButtonEdit:',
    parentAttributeName,
    arrayKey,
    attributeName,
    componentId
  );

  return (
    <>
      {isComponentSelected(componentId) && (
        <BlockControls>
          <ToolbarGroup>
            <ToolbarButton
              icon={link}
              label="Change Link"
              onClick={toggleURLInput}
              isPressed={!!isURLInputVisible}
              showTooltip={true}
              {...({} as any)}
            />
          </ToolbarGroup>

          {isURLInputVisible && (
            <Popover
              position="bottom"
              onClose={() => setIsURLInputVisible(false)}
              className="components-url-input-popover"
            >
              <div style={{ padding: '8px', width: '300px' }}>
                <TextControl
                  value={href}
                  onChange={setHref}
                  placeholder="Enter URL"
                  autoFocus
                />
              </div>
            </Popover>
          )}
        </BlockControls>
      )}

      <div className="button-block-wrapper">
        <RichText
          tagName={'a'}
          className={classnames('btn', className)}
          value={text}
          onChange={setText}
          onFocus={() => setSelectedComponent(componentId)}
          identifier={componentId}
          placeholder={placeholder}
          allowedFormats={[]}
          {...(href && { href: href })}
        />
      </div>
    </>
  );
};
