import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import type { CategoriaId } from '@/types';

/** Só aceita nomes de icones que existem no Feather */

type NomeIcone = ComponentProps<typeof Feather>['name'];
export interface Categoria {

    id: CategoriaId;
    nome: string;
    icone: NomeIcone;
    cor: string /** cor do icone e da fatia no grafico */
    fundo: string; /** Fundo clarinho atras do icone ;) */ 
}

export const CATEGORIAS_DESPESA: Categoria[] = [
    {
        id: 'mercado', nome: 'Mercado', icone: 'shopping-cart', cor: '#820AD1', fundo: '#EDE3F7',
    },
    {
        id: 'transporte', nome: 'Transporte', icone: 'truck', cor: '#C2410C', fundo: '#FDEBDD',
    },
    {
        id: 'casa', nome: 'Casa', icone: 'home', cor: '#2F5EB8', fundo: '#E3ECFA',
    },
    {
        id: 'lazer', nome: 'Lazer', icone: 'smile', cor: '#B3266B', fundo: '#FBE4EF',
    },
    {
        id: 'saude', nome: 'Saude', icone: 'heart', cor: '#0F7A4D', fundo: '#E0F3EA',
    },
    {
        id: 'outros', nome: 'Outros', icone: 'more-horizontal', cor: '#5B5170', fundo: '#EEEAF3',
    },
]

export const CATEGORIA_RECEITA: Categoria = {
    id: 'receita', nome: 'Receita', icone: 'arrow-up-right', cor: '#0F7A4D', fundo: '#E0F3EA',
};

export function buscarCategoria (id: CategoriaId): Categoria {
    return CATEGORIAS_DESPESA.find((c) => c.id === id) ?? CATEGORIA_RECEITA;
}

