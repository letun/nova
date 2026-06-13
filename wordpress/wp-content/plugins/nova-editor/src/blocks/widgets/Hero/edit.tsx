import { BlockEditProps } from '@wordpress/blocks';
import { useBlockProps } from '@wordpress/block-editor';

import classNames from 'classnames';

import { BlockProvider } from '@shared/context/BlockContext.tsx';

import { HeroAttributes, HeroEditAttributes } from './types.ts';
import { SectionEdit } from '@shared/ui/layout/index.ts';
import { HeadingEdit, TextEdit } from '@shared/ui/typography/index.ts';
import { ButtonEdit } from '@shared/ui/interactive/index.ts';

import { ImageEdit } from '@shared/ui/media/index.ts';

export const HeroEdit: React.ComponentType<BlockEditProps<HeroAttributes>> = ({
  attributes,
  setAttributes,
}: HeroEditAttributes) => {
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
                  'offset-xl-1',
                  'col-xl-4',
                  'col-md-6',
                  'offset-md-0',
                  'align-center',
                  'text-left',
                  'section__heading',
                  'section__heading--middle'
                )}
              >
                <HeadingEdit
                  attributeName="title"
                  levelAttributeName="titleLevel"
                  allowedLevels={[1, 2, 3]}
                />

                <TextEdit attributeName="text" />

                <div className="nova-actions">
                  <ButtonEdit
                    attributeName="mainButtonText"
                    hrefAttributeName="mainButtonHref"
                    className="btn--main"
                  />
                  <ButtonEdit
                    attributeName="secondaryButtonText"
                    hrefAttributeName="secondaryButtonHref"
                    className="btn--secondary"
                    placeholder="Secondary button ..."
                  />
                </div>
              </div>
              <div className="col-12 col-md-6 offset-md-0 text-center align-center">
                <ImageEdit
                  idAttributeName="mediaId"
                  srcAttributeName="mediaSrc"
                  altAttributeName="mediaAlt"
                  widthAttributeName="mediaWidth"
                  heightAttributeName="mediaHeight"
                />
              </div>
            </div>
          </div>
        </SectionEdit>
      </div>
    </BlockProvider>
  );
};
