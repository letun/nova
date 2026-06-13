import React from 'react';
import Edit from './edit';

const mockAttributes = { backgroundColor: 'secondary', content: 'Block 2 story content' };
const mockSetAttributes = (newAttrs) => console.log('Set attributes:', newAttrs);

export default {
  title: 'Nova Blocks/Block 2',
  component: Edit
};

const Template = (args) => (
  <Edit
    {...args}
    attributes={args.attributes || mockAttributes}
    setAttributes={args.setAttributes || mockSetAttributes}
  />
);

export const Primary = Template.bind({});
Primary.args = { attributes: { backgroundColor: 'primary', content: 'Primary Block 2 content' } };

export const Secondary = Template.bind({});
Secondary.args = { attributes: { backgroundColor: 'secondary', content: 'Secondary Block 2 content' } };
