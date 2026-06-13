<?php
/*
Plugin Name: Nova Editor
Description: Simple page builder. No code required.
Version: 1.0.0
Author: letun
*/

defined('ABSPATH') || exit;

// define('NOVA_EDITOR_VERSION', '1.0.0');
define('NOVA_EDITOR_VERSION', time());
define('NOVA_EDITOR_PATH', plugin_dir_path(__FILE__));
define('NOVA_EDITOR_URL', plugin_dir_url(__FILE__));

class NovaEditor {

    public function __construct() {
        $this->load_dependencies();

        new NovaPages();
        new NovaBlocks();
    }

    private function load_dependencies() {
        // Register post_type=nova_page pages
        require_once NOVA_EDITOR_PATH . 'includes/nova-pages.php';

        // Register styles, scripts and blocks
        require_once NOVA_EDITOR_PATH . 'includes/nova-blocks.php';
    }
}

new NovaEditor();
