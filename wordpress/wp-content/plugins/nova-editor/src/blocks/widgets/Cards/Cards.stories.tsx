import type { Meta, StoryObj } from '@storybook/react';

import Cards from './preview.tsx';

const mockAttributes = {
  title: 'Connect with Us on Social Media',
  titleLevel: 2,
  text: 'Follow us on our social media channels to stay updated with the latest news, promotions, and exclusive content.',
  cards: [
    {
      title: 'Instagram',
      description:
        'Get inspired by our visual content, behind‑the‑scenes stories, and daily updates. Follow us for stunning photos and reels!',
      buttonText: 'Follow on Instagram',
      buttonHref: 'https://instagram.com/',
    },
    {
      title: 'Facebook',
      description:
        'Join our community, participate in discussions, and get the latest updates about our products and events. Like our page today!',
      buttonText: 'Like on Facebook',
      buttonHref: 'https://facebook.com/',
    },
    {
      title: 'X (Twitter)',
      description:
        'Stay in the loop with our quick updates, industry news, and engaging conversations. Follow us for real‑time insights!',
      buttonText: 'Follow on X',
      buttonHref: 'https://x.com/',
    },
    {
      title: 'LinkedIn',
      description:
        'Connect professionally, read our industry insights, and learn about career opportunities. Join our network for business updates!',
      buttonText: 'Connect on LinkedIn',
      buttonHref: 'https://linkedin.com/',
    },
  ],
};

const meta: Meta<typeof Cards> = {
  title: 'Tiles/Cards',
  component: Cards,
  parameters: {
    docs: {
      description: {
        component: 'Cards component',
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
    cards: {
      control: {
        type: 'object',
      },
      description: 'Array of card objects to display',
      table: {
        type: {
          summary: 'Card[]',
          detail: `
{
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
}[]`,
        },
        defaultValue: {
          summary: '[]',
        },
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
type Story = StoryObj<typeof Cards>;

export const CardsStory: Story = {
  args: {
    ...mockAttributes,
  },
};
