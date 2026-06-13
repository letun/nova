import type { Meta, StoryObj } from '@storybook/react';

import Cta from './preview.tsx';

const meta: Meta<typeof Cta> = {
  title: 'Tiles/CTA',
  component: Cta,
  parameters: {
    docs: {
      description: {
        component: 'CTA component',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Title',
      table: {
        type: { summary: 'string' },
      },
    },
    titleLevel: {
      control: { type: 'select' },
      options: [1, 2],
      description: 'Title level (1-2)',
      table: {
        type: { summary: 'HeadingLevel' },
        defaultValue: { summary: '2' },
      },
    },
    text: {
      control: { type: 'text' },
      description: 'Text under title',
      table: {
        type: { summary: 'string' },
      },
    },
    buttonText: {
      control: { type: 'text' },
      description: 'Button text',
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
type Story = StoryObj<typeof Cta>;

export const CtaStory: Story = {
  args: {
    title: 'Your Next Sale Is Just a Post Away',
    titleLevel: 2,
    text: 'Don’t let opportunities slip through. Start selling on social media today.',
    buttonText: 'Start Selling',
    buttonHref: '#',
  },
};
