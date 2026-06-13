import { BlockEditProps } from '@wordpress/blocks';
import { useBlockProps } from '@wordpress/block-editor';

import classNames from 'classnames';

import { BlockProvider } from '@shared/context/BlockContext.tsx';

import { HeadingEdit, TextEdit } from '@shared/ui/typography/index.ts';
import { ButtonEdit } from '@shared/ui/interactive/index.ts';
import { SectionEdit } from '@shared/ui/layout/index.ts';
import { CtaAttributes, CtaEditAttributes } from './types.ts';

export const CtaEdit: React.ComponentType<BlockEditProps<CtaAttributes>> = ({
  attributes,
  setAttributes,
}: CtaEditAttributes) => {
  const blockProps = useBlockProps();

  const { className } = attributes;

  return (
    <BlockProvider attributes={attributes} setAttributes={setAttributes}>
      <div {...blockProps}>
        <SectionEdit className={className}>
          <div className="container">
            <div className="row">
              <div
                className={classNames(
                  'col-12',
                  'col-xl-8',
                  'col-lg-10',
                  'offset-xl-2',
                  'offset-lg-1',
                  'text-center',
                  'section__heading',
                  'section__heading--center'
                )}
              >
                <HeadingEdit
                  attributeName="title"
                  levelAttributeName="titleLevel"
                  allowedLevels={[2, 3]}
                />

                <TextEdit attributeName="text" />

                <ButtonEdit
                  attributeName="buttonText"
                  hrefAttributeName="buttonHref"
                />
              </div>
            </div>
          </div>
        </SectionEdit>
      </div>
    </BlockProvider>
  );
};
