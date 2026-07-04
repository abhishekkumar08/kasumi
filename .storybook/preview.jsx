import React from 'react';
import '../src/styles/index.css';
import '../src/styles/glass.css';
import '../src/styles/theme.css';
import '../src/styles/animations.css';
import '../src/styles/globals.css';

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/i,
    },
  },
  backgrounds: {
    default: 'dark-gradient',
    values: [
      {
        name: 'dark-gradient',
        value: 'linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0a0a0f 100%)',
      },
      {
        name: 'dark',
        value: '#0f0f23',
      },
      {
        name: 'purple-gradient',
        value: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 50%, #1a0a2e 100%)',
      },
      {
        name: 'white',
        value: '#ffffff',
      },
      {
        name: 'light-gradient',
        value: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 50%, #f5f7fa 100%)',
      },
      {
        name: 'light-gray',
        value: '#f0f2f5',
      },
    ],
  },
  layout: 'centered',
};

export const decorators = [
  (Story, context) => {
    const bg = context.globals.backgrounds?.value || 'linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0a0a0f 100%)';
    const isLight = bg.includes('#ffffff') || bg.includes('#f5f7fa') || bg.includes('#f0f2f5');
    
    return (
      <div 
        className={isLight ? 'kasumi-theme-light' : 'kasumi-theme-dark'}
        style={{
          minHeight: '400px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
        }}
      >
        <Story />
      </div>
    );
  },
];
