import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function Save({ attributes }) {
  const { backgroundColor, content } = attributes;

  return (
    <div
      {...useBlockProps.save({
        className: `block-2 ${
          backgroundColor === 'primary' ? 'is-primary' : 'is-secondary'
        }`
      })}
    >
      <h3>{ __('Block 2 Title', 'nova-blocks') }</h3>
      <RichText.Content value={ content } />
    </div>
  );
}
