import { __ } from '@wordpress/i18n';
import { useBlockProps, PanelBody, SelectControl, RichText } from '@wordpress/block-editor';
import { InspectorControls } from '@wordpress/editor';

import './editor.css';

export default function Edit({ attributes, setAttributes }) {
  const { backgroundColor, content } = attributes;

  return (
    <div {...useBlockProps()}>
      <InspectorControls>
        <PanelBody title={ __('Block Settings', 'nova-blocks') }>
          <SelectControl
            label={ __('Background Style', 'nova-blocks') }
            value={ backgroundColor }
            options={[
              { label: __('Primary', 'nova-blocks'), value: 'primary' },
              { label: __('Secondary', 'nova-blocks'), value: 'secondary' }
            ]}
            onChange={(newColor) => setAttributes({ backgroundColor: newColor })}
          />
        </PanelBody>
      </InspectorControls>

      <div
        className={`block-2 ${
          backgroundColor === 'primary' ? 'is-primary' : 'is-secondary'
        }`}
      >
        <h3>{ __('Block 2 Title', 'nova-blocks') }</h3>
        <RichText
          tagName="p"
          value={ content }
          onChange={(newContent) => setAttributes({ content: newContent })}
          placeholder={ __('Write block content…', 'nova-blocks') }
        />
      </div>
    </div>
  );
}
