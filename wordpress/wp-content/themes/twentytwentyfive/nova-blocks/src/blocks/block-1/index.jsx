import { __ } from '@wordpress/i18n';
import { registerBlockType } from '@wordpress/blocks';
import Edit from './edit';
import Save from './save';

registerBlockType('nova-blocks/block-1', {
  title: __('Block 1', 'nova-blocks'),
  icon: 'dashicons:admin-appearance',
  category: 'nova-blocks',
  attributes: {
    backgroundColor: {
      type: 'string',
      default: 'primary'
    },
    title: {
      type: 'string',
      source: 'text',
      selector: 'h3'
    }
  },
  edit: Edit,
  save: Save
});
