import classNames from 'classnames';

import { BlockSaveProps } from '@wordpress/blocks';

import { CardsSaveAttributes } from './types.ts';

import { SectionSave } from '@/shared/ui/layout/index.ts';
import { HeadingSave } from '@/shared/ui/typography/index.ts';
import { TextSave } from '@/shared/ui/typography/index.ts';
import { CardSave } from './ui/Card/index.ts';

export const CardsSave: React.ComponentType<
  BlockSaveProps<CardsSaveAttributes>
> = ({ attributes }) => {
  const { background, title, titleLevel, text, cards, className } = attributes;

  return (
    <SectionSave
      className={classNames('cards', className)}
      {...(background && { background })}
    >
      <div className="container">
        <div className="row">
          <div
            className={classNames(
              'col',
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
            <HeadingSave title={title} titleLevel={titleLevel} />
            {text && <TextSave text={text} />}
          </div>
        </div>
        {cards && (
          <div className="row">
            <div className="col-12">
              <div className="cards__list">
                {cards.length > 0 &&
                  cards.map(
                    (card, index) =>
                      card.title && <CardSave key={index} {...card} />
                  )}
              </div>
            </div>
          </div>
        )}
      </div>
    </SectionSave>
  );
};
