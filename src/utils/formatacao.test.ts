import { digitosParaCentavos, formatarMoeda } from '@/utils/moeda';
import { formatarMesCurto, rotuloDoDia, somarMeses } from '@/utils/datas';
import { describe, it, expect } from '@jest/globals';
describe('formatarMoeda', () => {
  it('formata no padrão brasileiro', () => {
    expect(formatarMoeda(124050)).toBe('R$ 1.240,50');
    expect(formatarMoeda(5)).toBe('R$ 0,05');
    expect(formatarMoeda(0)).toBe('R$ 0,00');
    expect(formatarMoeda(100000000)).toBe('R$ 1.000.000,00');
  });
  it('mostra o sinal de menos em valores negativos', () => {
    expect(formatarMoeda(-15000)).toBe('-R$ 150,00');
  });
});
describe('digitosParaCentavos', () => {
  it('lê o valor como caixa eletrônico', () => {
    expect(digitosParaCentavos('41230')).toBe(41230);
    expect(digitosParaCentavos('0,004')).toBe(4);
    expect(digitosParaCentavos('R$ 4,12')).toBe(412);
    expect(digitosParaCentavos('')).toBe(0);
  });
});
describe('datas', () => {
  it('soma e subtrai meses virando o ano', () => {
    expect(somarMeses('2026-12', 1)).toBe('2027-01');
    expect(somarMeses('2026-01', -1)).toBe('2025-12');
  });
  it('formata o mês curto', () => {
    expect(formatarMesCurto('2026-11')).toBe('Nov 2026');
    expect(formatarMesCurto('2027-03')).toBe('Mar 2027');
  });
  it('dá nome aos dias da lista', () => {
    expect(rotuloDoDia('2026-11-24', '2026-11-24')).toBe('Hoje');
    expect(rotuloDoDia('2026-11-23', '2026-11-24')).toBe('Ontem');
    expect(rotuloDoDia('2026-11-20', '2026-11-24')).toBe('20 de novembro');
    expect(rotuloDoDia('2026-12-31', '2027-01-01')).toBe('Ontem');
  });
});
