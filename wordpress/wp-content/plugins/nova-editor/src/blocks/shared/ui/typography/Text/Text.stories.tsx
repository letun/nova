import type { Meta, StoryObj } from '@storybook/react';

import Text from './preview.tsx';

const meta: Meta<typeof Text> = {
    title: 'Typography/Text',
    component: Text,
    parameters: {
        docs: {
            description: {
                component: 'Компонент для отображения текста',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        text: {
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
};

export default meta;
type Story = StoryObj<typeof Text>;

// Базовые истории
export const Paragraph: Story = {
    args: {
        text: 'Это пример текста внутри компонента параграфа.',
    },
};
