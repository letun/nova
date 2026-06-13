import type { Meta, StoryObj } from '@storybook/react';
import { ElementType } from 'react';

const meta = {
    title: 'Typography/HeadingHTML',
    parameters: {
      docs: {
          description: {
              component: 'Компонент для отображения заголовков уровней h1-h6',
          },
      },
    },
    tags: ['autodocs'],
    argTypes: {
        initialLevel: {
            control: { type: 'select' },
            options: [1, 2, 3, 4, 5, 6],
            description: 'Уровень заголовка (1-6)',
            table: {
                type: { summary: 'HeadingLevel' },
                defaultValue: { summary: '1' },
            },
        },
        value: {
            control: { type: 'text' },
            description: 'Содержимое заголовка',
            table: {
                type: { summary: 'string' },
            },
        },
        className: {
            control: { type: 'text' },
            description: 'Дополнительные CSS-классы',
            table: {
                type: { summary: 'string' },
            },
        },
    },
} satisfies Meta;

export default meta;

const render = (args) => {
  const initialLevel = args.initialLevel ?? 1;
  const Tag = `h${initialLevel}` as ElementType;

  return <Tag>{args.value}</Tag>
}

// Базовые истории
export const H1 = {
  args: {
    initialLevel: 1,
    value: 'Заголовок уровня H1',
  },
  render: render,
};

export const H2 = {
  args: {
    initialLevel: 2,
    value: 'Заголовок уровня H2',
  },
  render: render,
};

export const H3 = {
  args: {
    initialLevel: 3,
    value: 'Заголовок уровня H3',
  },
  render: render,
};

export const H4 = {
  args: {
    initialLevel: 4,
    value: 'Заголовок уровня H4',
  },
  render: render,
};

export const H5 = {
  args: {
    initialLevel: 5,
    value: 'Заголовок уровня H5',
  },
  render: render,
};

export const H6 = {
  args: {
    initialLevel: 6,
    value: 'Заголовок уровня H6',
  },
  render: render,
};

