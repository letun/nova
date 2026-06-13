import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import ReactDOMServer from 'react-dom/server';

import Heading from './preview.tsx';

const meta: Meta<typeof Heading> = {
  title: 'Typography/Heading',
  component: Heading,
  parameters: {
    docs: {
      source: {
        transform: (src: string, context: any) => {
          const html = ReactDOMServer.renderToStaticMarkup(
            React.createElement(Heading, context.args, context.args.children)
          );
          return html;
        },
      },
      description: {
        component: 'Компонент для отображения заголовков уровней h1-h6',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    titleLevel: {
      control: { type: 'select' },
      options: [1, 2, 3, 4, 5, 6],
      description: 'Уровень заголовка (1-6)',
      table: {
        type: { summary: 'HeadingLevel' },
        defaultValue: { summary: '1' },
      },
    },
    title: {
      control: { type: 'text' },
      description: 'Содержимое заголовка',
      table: {
        type: { summary: 'string' },
      },
    },
    className: {
      control: { type: 'text' },
      description: 'Additional class',
      table: {
        type: { summary: 'string' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const H1: Story = {
  args: {
    titleLevel: 1,
    title: 'Заголовок уровня H1',
  },
};

export const H2: Story = {
  args: {
    titleLevel: 2,
    title: 'Заголовок уровня H2',
  },
};

export const H3: Story = {
  args: {
    titleLevel: 3,
    title: 'Заголовок уровня H3',
  },
};

export const H4: Story = {
  args: {
    titleLevel: 4,
    title: 'Заголовок уровня H4',
  },
};

export const H5: Story = {
  args: {
    titleLevel: 5,
    title: 'Заголовок уровня H5',
  },
};

export const H6: Story = {
  args: {
    titleLevel: 6,
    title: 'Заголовок уровня H6',
  },
};
