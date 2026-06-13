import { FC } from 'react';
import { TextSaveAttributes } from './types.ts';

const Text: FC<TextSaveAttributes> = ({ text, className }) => {
  return <p className={className} dangerouslySetInnerHTML={{ __html: text }} />;
};

export default Text;
