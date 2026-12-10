import * as SQLite from 'expo-sqlite';
// Abre o arquivo sobrou.db dentro do celular (na primeira vez, cria o arquivo)
export const db = SQLite.openDatabaseSync('sobrou.db');
// Aumente este número sempre que mudar a estrutura das tabelas
const VERSAO_DO_BANCO = 1;
export async function prepararBanco(): Promise<void> {
const linha = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
const versaoAtual = linha?.user_version ?? 0;
if (versaoAtual >= VERSAO_DO_BANCO) return; // já está atualizado
if (versaoAtual < 1) {
await db.execAsync(`
PRAGMA journal_mode = WAL;
CREATE TABLE IF NOT EXISTS transacoes (
id INTEGER PRIMARY KEY AUTOINCREMENT,
tipo TEXT NOT NULL CHECK (tipo IN ('despesa', 'receita')),
valor_centavos INTEGER NOT NULL CHECK (valor_centavos > 0),
descricao TEXT NOT NULL,
categoria TEXT NOT NULL,
data TEXT NOT NULL,
criado_em TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_transacoes_data ON transacoes (data);
CREATE TABLE IF NOT EXISTS metas (
mes TEXT PRIMARY KEY,
valor_centavos INTEGER NOT NULL
);
`);
}
// Na v2, uma mudança nova entra assim: if (versaoAtual < 2) { ... }
await db.execAsync(`PRAGMA user_version = ${VERSAO_DO_BANCO}`);
}