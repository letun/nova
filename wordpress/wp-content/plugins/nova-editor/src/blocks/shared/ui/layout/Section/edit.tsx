import React from 'react';
import { InspectorControls, PanelColorSettings } from '@wordpress/block-editor';
import { PanelBody } from '@wordpress/components';

import classNames from 'classnames';

import { SectionEditAttributes } from './types.ts';

import { useBlockContext } from '@shared/context/BlockContext.tsx';

import type { BackgroundName } from '@shared/ui/utility/Background/types.ts';
import {
  getBackgroundHex,
  getBackgroundValue,
  backgrounds,
} from '@shared/ui/utility/Background/index.ts';

export const SectionEdit: React.FC<SectionEditAttributes> = ({
  children,
  className,
}) => {
  const { updateAttribute, getAttribute } = useBlockContext();

  const background: BackgroundName = getAttribute('background');

  const backgroundClass = background ? `bg-${background}` : '';

  return (
    <>
      {background && (
        <InspectorControls>
          <PanelBody title="Section Settings">
            <PanelColorSettings
              title="Background Color"
              colors={backgrounds}
              colorSettings={[
                {
                  label: 'Background',
                  value: getBackgroundHex(background),
                  onChange: colorHex => {
                    updateAttribute('background', getBackgroundValue(colorHex));
                  },
                },
              ]}
            />
          </PanelBody>
        </InspectorControls>
      )}

      <section
        className={classNames('section', backgroundClass, className)}
        {...(background !== undefined && { 'data-background': background })}
      >
        {children}
      </section>
    </>
  );
};
