<?php
/**
 * Class NovaPages
 * Register new post type "nova_page"
 */

if (!defined('ABSPATH')) {
    exit;
}

class NovaPages {

    /**
     * Constructor
     */
    public function __construct() {
        add_action('init', array($this, 'register_nova_post_type'));
        add_action('init', array($this, 'register_nova_taxonomy'));
    }

    /**
     * Register post type
     */
    public function register_nova_post_type() {
        $labels = array(
            'name' => __('Nova Pages', 'nova-editor'),
            'singular_name' => __('Nova Page', 'nova-editor'),
            'menu_name' => __('Nova Pages', 'nova-editor'),
            'name_admin_bar' => __('Nova Page', 'nova-editor'),
            'add_new' => __('Add New', 'nova-editor'),
            'add_new_item' => __('Add New Nova Page', 'nova-editor'),
            'new_item' => __('New Nova Page', 'nova-editor'),
            'edit_item' => __('Edit Nova Page', 'nova-editor'),
            'view_item' => __('View Nova Page', 'nova-editor'),
            'all_items' => __('All Nova Pages', 'nova-editor'),
            'search_items' => __('Search Nova Pages', 'nova-editor'),
            'parent_item_colon' => __('Parent Nova Pages:', 'nova-editor'),
            'not_found' => __('No nova pages found.', 'nova-editor'),
            'not_found_in_trash' => __('No nova pages found in Trash.', 'nova-editor')
        );

        $args = array(
            'labels' => $labels,
            'public' => true,
            'publicly_queryable' => true,
            'show_ui' => true,
            'show_in_menu' => true,
            'show_in_nav_menus' => true,
            'show_in_admin_bar' => true,
            'menu_position' => 25,
            'menu_icon' => 'dashicons-admin-page',
            'query_var' => true,
            'rewrite' => array('slug' => 'nova-page'),
            'capability_type' => 'post',
            'has_archive' => true,
            'hierarchical' => false,
            'supports' => array('title', 'editor', 'thumbnail'),
            'show_in_rest' => true,
            'taxonomies' => array('nova_category'),
        );
        register_post_type('nova_page', $args);
    }

    /**
     * Register taxonomy
     */
    public function register_nova_taxonomy() {
        $labels = array(
            'name' => __('Nova Categories', 'nova-editor'),
            'singular_name' => __('Nova Category', 'nova-editor'),
            'search_items' => __('Search Nova Categories', 'nova-editor'),
            'all_items' => __('All Nova Categories', 'nova-editor'),
            'parent_item' => __('Parent Nova Category', 'nova-editor'),
            'parent_item_colon' => __('Parent Nova Category:', 'nova-editor'),
            'edit_item' => __('Edit Nova Category', 'nova-editor'),
            'update_item' => __('Update Nova Category', 'nova-editor'),
            'add_new_item' => __('Add New Nova Category', 'nova-editor'),
            'new_item_name' => __('New Nova Category Name', 'nova-editor'),
            'menu_name' => __('Nova Categories', 'nova-editor'),
        );

        $args = array(
            'labels' => $labels,
            'hierarchical' => true,
            'public' => true,
            'show_ui' => true,
            'show_admin_column' => true,
            'show_in_nav_menus' => true,
            'show_tagcloud' => true,
            'show_in_rest' => true,
            'rewrite' => array('slug' => 'nova-category'),
        );

        register_taxonomy('nova_category', array('nova_page'), $args);
    }
}
