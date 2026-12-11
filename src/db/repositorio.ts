import { db } from '@/db/database';
import type { CategoriaId, NovaTransacao, TipoTransacao, Transacao } from '@/types';
// Como a linha chega do banco (snake_case, o padrão do SQL)
interface LinhaTransacao {
id: number;
tipo: TipoTransacao;
valor_centavos: number;
descricao: string;
categoria: CategoriaId;
data: string;
}
// Converte para o formato do app (camelCase, o padrão do JavaScript)
function paraTransacao(linha: LinhaTransacao): Transacao {
return {
id: linha.id,
tipo: linha.tipo,
valorCentavos: linha.valor_centavos,
descricao: linha.descricao,
categoria: linha.categoria,
data: linha.data,
};
}
const CAMPOS = 'id, tipo, valor_centavos, descricao, categoria, data';
export async function listarDoMes(mes: string): Promise<Transacao[]> {
const linhas = await db.getAllAsync<LinhaTransacao>(
`SELECT ${CAMPOS} FROM transacoes
WHERE data LIKE ?
ORDER BY data DESC, id DESC`,
[`${mes}-%`],
);
return linhas.map(paraTransacao);
}
export async function inserir(nova: NovaTransacao): Promise<number> {
const resultado = await db.runAsync(
`INSERT INTO transacoes (tipo, valor_centavos, descricao, categoria, data)
VALUES (?, ?, ?, ?, ?)`,
[nova.tipo, nova.valorCentavos, nova.descricao, nova.categoria, nova.data],
);
return resultado.lastInsertRowId;
}
export async function atualizar(id: number, dados: NovaTransacao): Promise<void> {
await db.runAsync(
`UPDATE transacoes
SET tipo = ?, valor_centavos = ?, descricao = ?, categoria = ?, data = ?
WHERE id = ?`,
[dados.tipo, dados.valorCentavos, dados.descricao, dados.categoria, dados.data, id],
);
}
export async function excluir(id: number): Promise<void> {
    await db.runAsync('DELETE FROM transacoes WHERE id = ?', [id]);
}
export async function totalDespesasDoMes(mes: string): Promise<number> {
const linha = await db.getFirstAsync<{ total: number }>(
`SELECT COALESCE(SUM(valor_centavos), 0) AS total
FROM transacoes
WHERE tipo = 'despesa' AND data LIKE ?`,
[`${mes}-%`],
);
return linha?.total ?? 0;
}
// Meta do mês. Se o mês não tiver uma, vale a última definida antes dele.
export async function buscarMeta(mes: string): Promise<number> {
const linha = await db.getFirstAsync<{ valor_centavos: number }>(
'SELECT valor_centavos FROM metas WHERE mes <= ? ORDER BY mes DESC LIMIT 1',
[mes],
);
return linha?.valor_centavos ?? 0;
}
export async function salvarMeta(mes: string, valorCentavos: number): Promise<void> {
await db.runAsync(
`INSERT INTO metas (mes, valor_centavos) VALUES (?, ?)
ON CONFLICT (mes) DO UPDATE SET valor_centavos = excluded.valor_centavos`,
[mes, valorCentavos],
);
}