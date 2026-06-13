import React from 'react';
import Edit from './edit';

const mockAttributes = { backgroundColor: 'primary', title: 'Block 1 Story' };
const mockSetAttributes = (newAttrs) => console.log('Set attributes:', newAttrs);

export default {
  title: 'Nova Blocks/Block 1',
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
Primary.args = { attributes: { backgroundColor: 'primary', title: 'Primary Block' } };

export const Secondary = Template.bind({});
Secondary.args = { attributes: { backgroundColor: 'secondary', title: 'Secondary Block' } };
