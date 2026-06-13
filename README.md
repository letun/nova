# Nova editor

Simple Gutenberg editor with custom blocks and an isolated design system.

## Tech stack & approach:

Docker — containerized development environment ensuring consistent WordPress (+ PHPMysql + Storybook) setup across all team members, with isolated services for web server, database (MySQL), and PHP.

WP + Gutenberg — core foundation, content is managed through the standard block editor.

Custom blocks — bespoke React/TSX blocks built to cover unique business scenarios that standard Gutenberg blocks cannot address.

Design System — a unified library of UI components, design tokens (colors, typography, spacing), and patterns ensuring consistency across both admin and frontend.

Storybook — an interactive catalog of all UI components and custom blocks, allowing developers and designers to build, test, and document elements in isolation from WordPress.

## Getting Started

```bash
docker-compose up --build

// Stop and remove containers
docker-compose down
```

## Plugin files

https://github.com/letun/nova/tree/main/wordpress/wp-content/plugins/nova-editor

## Example of a Button component

https://github.com/letun/nova/tree/main/wordpress/wp-content/plugins/nova-editor/src/blocks/shared/ui/interactive/Button
