export type TipoTransacao = 'despesa' | 'receita';

export type CategoriaId =
  'mercado' | 'transporte' | 'casa' | 'lazer' | 'saude' | 'outros' | 'receita';

  export interface Transacao {
    id: number;
    tipo: TipoTransacao; /** So aceita dois textos (despesa e receita) qualquer outro valor vira erro no editor */
    valorCentavos: number; /**R$ 412,3 é guardado como 41230 */
    descricao: string;
    categoria: CategoriaId;
    data: string; /** formato 'AAAA-MM-DD, ex: '2026-11-24' */
}
export type NovaTransacao = Omit<Transacao, 'id'>;
