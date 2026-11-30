/** @type {import('tailwindcss').Config} */
module.exports = {
// Onde o Tailwind procura classes. Se faltar uma pasta aqui, o estilo não aparece!
content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
presets: [require('nativewind/preset')],
theme: {
extend: {
colors: {
roxo: '#820AD1',
'roxo-escuro': '#6A08AB', // fundo do seletor Despesa/Receita
lavanda: '#EDE3F7',
texto: '#1F1230',
apoio: '#6B6380', // textos secundários (tirado das telas)
despesa: '#C2410C',
receita: '#0F7A4D',
fundo: '#F5F0FA',
borda: '#E7DFF0',
},
fontFamily: {
titulo: ['PlusJakartaSans_800ExtraBold'],
'titulo-bold': ['PlusJakartaSans_700Bold'],
corpo: ['Inter_400Regular'],
'corpo-semi': ['Inter_600SemiBold'],
},
},
},
plugins: [],
};