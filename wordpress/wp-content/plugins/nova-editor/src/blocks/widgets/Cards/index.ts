import { registerBlockType } from '@wordpress/blocks';

import metadata from './block.json';

import { CardsSave } from './save.tsx';
import { CardsEdit } from './edit.tsx';

registerBlockType(metadata.name, {
  ...metadata,
  edit: CardsEdit,
  save: CardsSave,
});
