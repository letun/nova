import { registerBlockType } from '@wordpress/blocks';

import { CtaEdit } from './edit.tsx';
import { CtaSave } from './save.tsx';

import metadata from './block.json';

registerBlockType(metadata.name, {
  ...metadata,
  edit: CtaEdit,
  save: CtaSave,
});
