// Extender en tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        'asphalt': '#0A0A0B',
        'ink': '#141416',
        'graphite': '#232327',
        'concrete': '#8D8A85',
        'bone': '#ECE8E1',
        'chrome-1': '#F5F6F8',
        'chrome-2': '#A9AEB6',
        'chrome-3': '#5B6068',
        'ice': '#7DB4EA',
        'oxblood': '#5B1621',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        body: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        gothic: ['UnifrakturMaguntia', 'serif'],
      },
      borderRadius: { DEFAULT: '2px' },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-inout': 'cubic-bezier(0.87, 0, 0.13, 1)',
      },
    },
  },
}
