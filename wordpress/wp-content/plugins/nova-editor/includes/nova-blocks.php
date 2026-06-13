<?php
/**
 * Class NovaBlocks
 * Purpose: Manages frontend/backend assets and block registration
 *
 * Add new Gutenberg Block:
 * 1. Create the block directory
 * Make a new folder for your block:
 * `src/blocks/widgets/NewBlock/`
 * 
 * 2. Create a block prototype
 * Create the preview.js file and the .Stories.ts files:
 * `src/blocks/widgets/NewBlock/preview.tsx`
 * `src/blocks/widgets/NewBlock/NewBlock.stories.tsx`
 * 
 * 3. Implement the block component
 * Create the main block file:
 * `src/blocks/widgets/NewBlock/index.ts`
 * Add your block logic, registration, and UI code here.
 * 
 * 4. Add style file
 * `src/blocks/widgets/NewBlock/styles.scss`
 * 
 * Add file to main styles
 * `src/blocks/app/styles/main.scss`
 * 
 * 5. Add script file
 * `src/blocks/widgets/NewBlock/script.js`
 * 
 * Add file to main script
 * `src/blocks/app/script.js`
 * 
 * 6. Register the block
 * Import and add the new block to the main widgets index:
 * `src/blocks/widgets/index.ts`
 * 
 */

if (!defined('ABSPATH')) {
    exit;
}

class NovaBlocks {

    /**
     * Constructor
     */
    public function __construct() {
        add_action('wp_enqueue_scripts', [$this, 'enqueue_frontend_assets']);
        add_action('enqueue_block_editor_assets', [$this, 'enqueue_editor_assets']);
        add_action('init', [$this, 'register_blocks']);
    }

    /**
     * Register styles
     */
    public function enqueue_frontend_assets() {
        if (is_singular('nova_page')) {
            wp_enqueue_style(
                'nova-frontend',
                NOVA_EDITOR_URL . 'build/nova-frontend.css',
                [],
                NOVA_EDITOR_VERSION
            );

            wp_enqueue_style(
                'slick-css',
                'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css',
                [],
                '1.8.1'
            );

            wp_enqueue_style(
                'slick-theme-css',
                'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css',
                [],
                '1.8.1'
            );

            wp_enqueue_script(
                'slick-js',
                'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js',
                ['jquery'],
                '1.8.1',
                true
            );

            wp_enqueue_script(
                'nova-script',
                NOVA_EDITOR_URL . 'build/nova-script.js',
                [],
                NOVA_EDITOR_VERSION,
                true
            );
        }
    }

    /**
     * Register scripts
     */
    public function enqueue_editor_assets() {
        $screen = get_current_screen();

        /* Load in admin area */
        if ($screen && $screen->post_type === 'nova_page') {
            wp_enqueue_script(
                'nova-blocks',
                NOVA_EDITOR_URL . 'build/index.js',
                [
                    'wp-blocks',
                    'wp-element',
                    'wp-block-editor',
                    'wp-components',
                    'wp-i18n',
                    'wp-media-utils'
                ],
                NOVA_EDITOR_VERSION,
                true
            );

            wp_enqueue_style(
                'nova-frontend',
                NOVA_EDITOR_URL . 'build/nova-frontend.css',
                ['wp-editor'],
                NOVA_EDITOR_VERSION
            );

            wp_enqueue_style(
                'nova-editor',
                NOVA_EDITOR_URL . 'build/nova-editor.css',
                ['wp-edit-blocks'],
                NOVA_EDITOR_VERSION
            );

            wp_enqueue_style(
                'nova-index',
                NOVA_EDITOR_URL . 'build/index.css',
                ['nova-editor'],
                NOVA_EDITOR_VERSION
            );
        }
    }

    /**
     * Register blocks
     */
    public function register_blocks() {
        register_block_type( NOVA_EDITOR_URL . 'build/index.js');
    }
}
