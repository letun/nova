import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    InspectorControls 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    SelectControl, 
    TextControl,
    ColorPalette 
} from '@wordpress/components';

import './editor.css';

export default function Edit({ attributes, setAttributes }) {
    const { backgroundColor, title, customClass } = attributes;

    // Классы с использованием CSS-переменных
    const blockClasses = [
        'nova-block-1',
        backgroundColor === 'primary' && 'is-primary',
        backgroundColor === 'secondary' && 'is-secondary',
        customClass
    ].filter(Boolean).join(' ');

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Block Settings', 'nova-blocks')} initialOpen={true}>
                    <SelectControl
                        label={__('Background Style', 'nova-blocks')}
                        value={backgroundColor}
                        options={[
                            { label: __('Primary', 'nova-blocks'), value: 'primary' },
                            { label: __('Secondary', 'nova-blocks'), value: 'secondary' },
                            { label: __('None', 'nova-blocks'), value: 'none' }
                        ]}
                        onChange={(newColor) => setAttributes({ backgroundColor: newColor })}
                    />
                    
                    <TextControl
                        label={__('Title', 'nova-blocks')}
                        value={title}
                        onChange={(newTitle) => setAttributes({ title: newTitle })}
                        placeholder={__('Enter title here...', 'nova-blocks')}
                    />

                    <TextControl
                        label={__('Additional CSS Class', 'nova-blocks')}
                        value={customClass}
                        onChange={(newClass) => setAttributes({ customClass: newClass })}
                    />
                </PanelBody>
            </InspectorControls>

            <div {...useBlockProps({ className: blockClasses })}>
                {title && (
                    <h3 className="nova-block-1__title">
                        {title}
                    </h3>
                )}
                <div className="nova-block-1__content">
                    <p>
                        {__('This is block 1 in editor', 'nova-blocks')}
                    </p>
                </div>
            </div>
        </>
    );
}