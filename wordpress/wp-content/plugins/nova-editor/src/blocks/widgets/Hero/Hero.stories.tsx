import type { Meta, StoryObj } from '@storybook/react';

import Hero from './preview.tsx';

const meta: Meta<typeof Hero> = {
  title: 'Tiles/Hero',
  component: Hero,
  parameters: {
    docs: {
      description: {
        component: 'Hero component',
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
    mainButtonText: {
      control: { type: 'text' },
      description: 'Main Button text',
      table: {
        type: { summary: 'string' },
      },
    },
    mainButtonHref: {
      control: { type: 'text' },
      description: 'Main Button href',
      table: {
        type: { summary: 'string' },
      },
    },
    secondaryButtonText: {
      control: { type: 'text' },
      description: 'Secondary Button text',
      table: {
        type: { summary: 'string' },
      },
    },
    secondaryButtonHref: {
      control: { type: 'text' },
      description: 'Secondary Button href',
      table: {
        type: { summary: 'string' },
      },
    },
    mediaSrc: {
      control: { type: 'text' },
      description: 'Image source',
      table: {
        type: { summary: 'string' },
      },
    },
    mediaAlt: {
      control: { type: 'text' },
      description: 'Image alt text',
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
type Story = StoryObj<typeof Hero>;

export const HeroStory: Story = {
  args: {
    title: 'Social Selling Made Simple',
    titleLevel: 1,
    text: 'Post. Engage. Sell. Repeat. Turn your social media presence into a sales machine — in minutes.',
    mainButtonText: 'Get started',
    mainButtonHref: '#',
    secondaryButtonText: 'Learn more',
    secondaryButtonHref: '#',
  },
};
