import { __ } from '@wordpress/i18n';
import { registerBlockType } from '@wordpress/blocks';
import Edit from './edit';
import Save from './save';

registerBlockType('nova-blocks/block-2', {
  title: __('Block 2', 'nova-blocks'),
  icon: 'dashicons:admin-tools',
  category: 'nova-blocks',
  attributes: {
    backgroundColor: {
      type: 'string',
      default: 'secondary'
    },
    content: {
      type: 'string',
      source: 'html',
      selector: 'p'
    }
  },
  edit: Edit,
  save: Save
});
