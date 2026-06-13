import type { Meta, StoryObj } from '@storybook/react';

import Button from './preview.tsx';

const meta: Meta<typeof Button> = {
  title: 'Interactive/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: 'Button component',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: { type: 'text' },
      description: 'Button title',
      table: {
        type: { summary: 'string' },
      },
    },
    href: {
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
type Story = StoryObj<typeof Button>;

export const MainButton: Story = {
  args: {
    href: 'https://example.com',
    text: 'Main button',
  },
};

export const SecondaryButton: Story = {
  args: {
    href: 'https://example.com',
    text: 'Secondary button',
    className: 'btn--secondary',
  },
};
