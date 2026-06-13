import styles from './Background.modules.scss';

import { BackgroundOption, BackgroundName } from './types.ts';

export const backgrounds: BackgroundOption[] = [
  { name: 'White', color: styles['bg-white'], value: 'white' },
  { name: 'Blue', color: styles['bg-blue'], value: 'blue' },
  { name: 'Red', color: styles['bg-red'], value: 'red' },
  { name: 'Green', color: styles['bg-green'], value: 'green' },
  { name: 'Yellow', color: styles['bg-yellow'], value: 'yellow' },
  { name: 'Gray', color: styles['bg-gray'], value: 'gray' },
];

export const getBackground = (name: BackgroundName): string =>
  backgrounds[name];

export const getBackgroundValue = (hexColor: string) => {
  const option = backgrounds.find(opt => opt.color === hexColor);
  return option ? option.value : 'white';
};

export const getBackgroundHex = (color: BackgroundName) => {
  const option = backgrounds.find(opt => opt.value === color);
  return option ? option.color : '#FFFFFF';
};
