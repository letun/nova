import { registerBlockType } from '@wordpress/blocks';
import { HeroEdit } from './edit.tsx';
import { HeroSave } from './save.tsx';

import metadata from './block.json';

registerBlockType(metadata.name, {
  ...metadata,
  edit: HeroEdit,
  save: HeroSave,
});
