import { useBlockProps } from '@wordpress/block-editor';

export default function Save({ attributes }) {
  const { backgroundColor, title } = attributes;

  return (
    <div
      {...useBlockProps.save({
        className: `block-1 ${
          backgroundColor === 'primary' ? 'is-primary' : 'is-secondary'
        }`
      })}
    >
      <h3>{ title }</h3>
      <p>This is block 1 saved content</p>
    </div>
  );
}
