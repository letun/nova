import { FC } from 'react';
import classNames from 'classnames';

import { CtaSaveAttributes } from './types.ts';

import Heading from '@shared/ui/typography/Heading/preview.tsx';
import Text from '@shared/ui/typography/Text/preview.tsx';
import Button from '@shared/ui/interactive/Button/preview.tsx';

const Cta: FC<CtaSaveAttributes> = ({
  title,
  titleLevel,
  text,
  buttonText,
  buttonHref,
}) => {
  return (
    <section className="section">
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
            <Heading title={title} titleLevel={titleLevel} />
            {text && <Text text={text} />}
            <Button text={buttonText} href={buttonHref} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
