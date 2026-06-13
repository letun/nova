import { FC } from 'react';
import classNames from 'classnames';

import { HeroSaveAttributes } from './types.ts';

import Heading from '@shared/ui/typography/Heading/preview.tsx';
import Text from '@shared/ui/typography/Text/preview.tsx';
import Button from '@shared/ui/interactive/Button/preview.tsx';
import Image from '@shared/ui/media/Image/preview.tsx';

const Cta: FC<HeroSaveAttributes> = ({
  title,
  titleLevel,
  text,
  mainButtonHref,
  mainButtonText,
  secondaryButtonText,
  secondaryButtonHref,
  mediaSrc,
  mediaAlt,
  mediaWidth,
  mediaHeight,
}) => {
  return (
    <section className="section">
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
            <Heading title={title} titleLevel={titleLevel} />
            {text && <Text text={text} />}
            <div className="nova-actions">
              <Button text={mainButtonText} href={mainButtonHref} />
              <Button text={secondaryButtonText} href={secondaryButtonHref} />
            </div>
          </div>
          <div
            className={classNames(
              'col-12',
              'col-md-6',
              'offset-md-0',
              'text-center',
              'align-center',
              'section__heading',
              'section__heading--middle'
            )}
          >
            <Image
              src={mediaSrc}
              alt={mediaAlt}
              width={mediaWidth}
              height={mediaHeight}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
