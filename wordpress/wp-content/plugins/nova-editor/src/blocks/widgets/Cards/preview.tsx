import { FC } from 'react';
import classNames from 'classnames';

import { CardsSaveAttributes } from './types.ts';

import Heading from '@shared/ui/typography/Heading/preview.tsx';
import Text from '@shared/ui/typography/Text/preview.tsx';
import Cards from '@widgets/Cards/ui/Card/preview.tsx';

const Card: FC<CardsSaveAttributes> = ({ title, titleLevel, text, cards }) => {
  return (
    <section className="section cards">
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
              'section__heading'
            )}
          >
            <Heading title={title} titleLevel={titleLevel} />
            {text && <Text text={text} />}
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            {cards && (
              <div className="cards__list">
                {cards.length > 0 &&
                  cards.map(
                    (card, index) =>
                      card.title && <Cards key={index} {...card} />
                  )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Card;
