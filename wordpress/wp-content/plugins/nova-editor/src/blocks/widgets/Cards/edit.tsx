import { BlockEditProps } from '@wordpress/blocks';
import { useBlockProps } from '@wordpress/block-editor';

import classNames from 'classnames';

import { BlockProvider } from '@shared/context/BlockContext.tsx';

import { CardsAttributes, CardsEditAttributes } from './types.ts';

import { SectionEdit } from '@/shared/ui/layout/index.ts';
import { HeadingEdit } from '@shared/ui/typography/Heading/edit.tsx';
import { TextEdit } from '@shared/ui/typography/Text/edit.tsx';

import { CardEdit } from './ui/Card/index.ts';
import CardPlaceholderEdit from './ui/CardPlaceholder/CardPlaceholder.tsx';

export const CardsEdit: React.ComponentType<
  BlockEditProps<CardsAttributes>
> = ({ attributes, setAttributes }: CardsEditAttributes) => {
  const { cards, className } = attributes;

  const addCard = () => {
    const newCards = [
      ...cards,
      {
        title: '',
      },
    ];
    setAttributes({ cards: newCards });
  };

  const removeCard = index => {
    const newCards = cards.filter((_, i) => i !== index);
    setAttributes({ cards: newCards });
  };

  const blockProps = useBlockProps();

  return (
    <BlockProvider attributes={attributes} setAttributes={setAttributes}>
      <div {...blockProps}>
        <SectionEdit className={classNames('cards', className)}>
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
                  'section__heading'
                )}
              >
                <HeadingEdit
                  attributeName="title"
                  levelAttributeName="titleLevel"
                  allowedLevels={[2, 3]}
                />
                <TextEdit attributeName="text" />
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="cards__list">
                  {cards &&
                    cards.length > 0 &&
                    cards.map((_, index) => (
                      <CardEdit
                        key={index}
                        parentAttributeName="cards"
                        titleAttributeName="title"
                        descriptionAttributeName="description"
                        buttonTextAttributeName="buttonText"
                        buttonHrefAttributeName="buttonHref"
                        arrayKey={index}
                        onRemove={() => removeCard(index)}
                        className="cards__item"
                      />
                    ))}
                  <CardPlaceholderEdit
                    onAdd={addCard}
                    className="cards__item"
                  />
                </div>
              </div>
            </div>
          </div>
        </SectionEdit>
      </div>
    </BlockProvider>
  );
};
