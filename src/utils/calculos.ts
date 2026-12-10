import type { CategoriaId, TipoTransacao, Transacao } from '@/types';
import { rotuloDoDia } from '@/utils/datas';
// Soma os valores de um tipo (despesa ou receita)
export function somarPorTipo(lista: Transacao[], tipo: TipoTransacao): number {
  return lista.filter((t) => t.tipo === tipo).reduce((soma, t) => soma + t.valorCentavos, 0);
}
// Os três números do card principal da tela Início
export function resumoDoMes(lista: Transacao[]) {
  const entrou = somarPorTipo(lista, 'receita');
  const saiu = somarPorTipo(lista, 'despesa');
  return { entrou, saiu, saldo: entrou - saiu };
}
// Meta = limite de gastos do mês
export function progressoDaMeta(gasto: number, meta: number) {
  if (meta <= 0) {
    return { percentual: 0, restante: 0, estourou: false };
  }
  return {
    percentual: Math.round((gasto / meta) * 100),
    restante: meta - gasto, // negativo quando passou do limite
    estourou: gasto > meta,
  };
}
export interface FatiaCategoria {
  categoria: CategoriaId;
  total: number; // em centavos
  percentual: number; // 0 a 100, arredondado
}
// Quanto foi gasto em cada categoria, do maior para o menor
export function gastosPorCategoria(lista: Transacao[]): FatiaCategoria[] {
  const totalGeral = somarPorTipo(lista, 'despesa');
  if (totalGeral === 0) return [];
  const totais = new Map<CategoriaId, number>();
  for (const t of lista) {
    if (t.tipo !== 'despesa') continue;
    totais.set(t.categoria, (totais.get(t.categoria) ?? 0) + t.valorCentavos);
  }
  return [...totais.entries()]
    .map(([categoria, total]) => ({
      categoria,
      total,
      percentual: Math.round((total / totalGeral) * 100),
    }))
    .sort((a, b) => b.total - a.total);
}
// Diferença em % entre dois meses. null quando não dá para comparar.
export function variacaoPercentual(anterior: number, atual: number): number | null {
  if (anterior === 0) return null;
  return Math.round(((atual - anterior) / anterior) * 100);
}
export interface GrupoDoDia {
  dia: string; // '2026-11-24'
  titulo: string; // 'Hoje', 'Ontem', '20 de novembro'
  data: Transacao[]; // o SectionList exige que o nome seja "data"
}
// Agrupa as transações por dia, do mais recente para o mais antigo
export function agruparPorDia(lista: Transacao[], hoje: string): GrupoDoDia[] {
  const ordenada = [...lista].sort((a, b) => {
    if (a.data !== b.data) return a.data < b.data ? 1 : -1;
    return b.id - a.id; // mesmo dia: a cadastrada por último primeiro
  });
  const grupos: GrupoDoDia[] = [];
  for (const t of ordenada) {
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.dia === t.data) {
      ultimo.data.push(t);
    } else {
      grupos.push({ dia: t.data, titulo: rotuloDoDia(t.data, hoje), data: [t] });
    }
  }
  return grupos;
}
