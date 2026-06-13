<?php

function nova_blocks_register_category($categories, $post) {
  return array_merge(
    $categories,
    array(
      array(
        'slug' => 'nova-blocks',
        'title' => __('Nova Blocks', 'nova-blocks'),
      ),
    )
  );
}
add_filter('block_categories_all', 'nova_blocks_register_category', 10, 2);

function nova_blocks_register_blocks() {
  // Регистрируем блок 1
  register_block_type('nova-blocks/block-1', array(
    'editor_script' => 'nova-blocks-script',
    'editor_style'  => 'nova-blocks-editor-css',
    'style'         => 'nova-blocks-frontend-css'
  ));

  // Регистрируем блок 2
  register_block_type('nova-blocks/block-2', array(
    'editor_script' => 'nova-blocks-script',
    'editor_style'  => 'nova-blocks-editor-css',
    'style'         => 'nova-blocks-frontend-css'
  ));
}
add_action('init', 'nova_blocks_register_blocks');

function nova_blocks_enqueue_block_assets() {
  $theme_path = get_template_directory();
  $theme_uri = get_template_directory_uri();

  $style_path = $theme_path . '/nova-blocks/build/style-index.css';
  $editor_path = $theme_path . '/nova-blocks/build/index.css';

  // Подключаем стили фронтенда, если файл существует
  if (file_exists($style_path)) {
    wp_enqueue_style(
      'nova-blocks-frontend-css',
      $theme_uri . '/nova-blocks/build/style-index.css',
      array(),
      filemtime($style_path)
    );
  }

  // Подключаем стили редактора, если файл существует
  if (file_exists($editor_path)) {
    wp_enqueue_style(
      'nova-blocks-editor-css',
      $theme_uri . '/nova-blocks/build/index.css',
      array('wp-edit-blocks'),
      filemtime($editor_path)
    );
  }
}
add_action('enqueue_block_assets', 'nova_blocks_enqueue_block_assets');

function nova_blocks_enqueue_editor_assets() {
  wp_enqueue_script(
    'nova-blocks-script',
    get_template_directory_uri() . '/nova-blocks/build/index.js',
    array('wp-blocks', 'wp-element', 'wp-editor'),
    filemtime(get_template_directory() . '/nova-blocks/build/index.js'),
    true
  );
}
add_action('enqueue_block_editor_assets', 'nova_blocks_enqueue_editor_assets');
