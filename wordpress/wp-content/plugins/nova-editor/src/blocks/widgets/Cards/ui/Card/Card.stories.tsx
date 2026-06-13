import type { Meta, StoryObj } from '@storybook/react';

import Card from './preview.tsx';

const meta: Meta<typeof Card> = {
  title: 'Tiles/Cards/Card',
  component: Card,
  parameters: {
    docs: {
      description: {
        component: 'Card component',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Button title',
      table: {
        type: { summary: 'string' },
      },
    },
    description: {
      control: { type: 'text' },
      description: 'Button title',
      table: {
        type: { summary: 'string' },
      },
    },
    buttonText: {
      control: { type: 'text' },
      description: 'Show more',
      table: {
        type: { summary: 'string' },
      },
    },
    buttonHref: {
      control: { type: 'text' },
      description: 'Button href',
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
type Story = StoryObj<typeof Card>;

export const CardDefault: Story = {
  args: {
    title: 'Card title',
    description:
      'Card description with <b>bold</b> and <a href="#link">link</a>',
    buttonText: 'Show more',
    buttonHref: '#more',
  },
};

export const CardWithoutText: Story = {
  args: {
    title: 'Card title',
    buttonText: 'Show more',
    buttonHref: '#more',
  },
};

export const CardWithoutButton: Story = {
  args: {
    title: 'Card title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco',
  },
};
