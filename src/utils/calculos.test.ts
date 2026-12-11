import type { Transacao } from '@/types';
import { describe, it, expect } from '@jest/globals';
import {
  agruparPorDia,
  gastosPorCategoria,
  progressoDaMeta,
  resumoDoMes,
  variacaoPercentual,
} from '@/utils/calculos';
// Dados de exemplo parecidos com as telas do briefing
const lista: Transacao[] = [
  {
    id: 1,
    tipo: 'receita',
    valorCentavos: 380000,
    descricao: 'Salário',
    categoria: 'receita',
    data: '2026-11-05',
  },
  {
    id: 2,
    tipo: 'despesa',
    valorCentavos: 41230,
    descricao: 'Mercado do mês',
    categoria: 'mercado',
    data: '2026-11-24',
  },
  {
    id: 3,
    tipo: 'despesa',
    valorCentavos: 15000,
    descricao: 'Gasolina',
    categoria: 'transporte',
    data: '2026-11-23',
  },
  {
    id: 4,
    tipo: 'despesa',
    valorCentavos: 6890,
    descricao: 'Pizza de sábado',
    categoria: 'lazer',
    data: '2026-11-23',
  },
  {
    id: 5,
    tipo: 'despesa',
    valorCentavos: 18640,
    descricao: 'Conta de luz',
    categoria: 'casa',
    data: '2026-11-20',
  },
];
describe('resumoDoMes', () => {
  it('soma receitas, despesas e calcula o saldo', () => {
    expect(resumoDoMes(lista)).toEqual({ entrou: 380000, saiu: 81760, saldo: 298240 });
  });
  it('devolve tudo zero para uma lista vazia', () => {
    expect(resumoDoMes([])).toEqual({ entrou: 0, saiu: 0, saldo: 0 });
  });
});
describe('progressoDaMeta', () => {
  it('calcula o percentual e quanto falta (exemplo do briefing)', () => {
    expect(progressoDaMeta(255950, 300000)).toEqual({
      percentual: 85,
      restante: 44050,
      estourou: false,
    });
  });
  it('avisa quando passou do limite', () => {
    expect(progressoDaMeta(310000, 300000)).toEqual({
      percentual: 103,
      restante: -10000,
      estourou: true,
    });
  });
  it('não divide por zero quando não há meta', () => {
    expect(progressoDaMeta(5000, 0)).toEqual({
      percentual: 0,
      restante: 0,
      estourou: false,
    });
  });
});
describe('gastosPorCategoria', () => {
  it('ordena da maior para a menor e ignora receitas', () => {
    const fatias = gastosPorCategoria(lista);
    expect(fatias.map((f) => f.categoria)).toEqual(['mercado', 'casa', 'transporte', 'lazer']);
    expect(fatias[0]).toEqual({ categoria: 'mercado', total: 41230, percentual: 50 });
  });
  it('devolve lista vazia quando não há despesas', () => {
    expect(gastosPorCategoria([])).toEqual([]);
  });
});
describe('variacaoPercentual', () => {
  it('compara outubro com novembro (exemplo do briefing)', () => {
    expect(variacaoPercentual(291000, 255950)).toBe(-12);
  });
  it('devolve null quando o mês anterior não tem gastos', () => {
    expect(variacaoPercentual(0, 10000)).toBeNull();
  });
});
describe('agruparPorDia', () => {
  it('cria um grupo por dia, do mais recente para o mais antigo', () => {
    const grupos = agruparPorDia(lista, '2026-11-24');
    expect(grupos.map((g) => g.titulo)).toEqual([
      'Hoje',
      'Ontem',
      '20 de novembro',
      '5 de novembro',
    ]);
    expect(grupos[1].data.map((t) => t.id)).toEqual([4, 3]);
  });
});
