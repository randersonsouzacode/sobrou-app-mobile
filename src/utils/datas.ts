const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];
function doisDigitos(numero: number): string {
  return numero.toString().padStart(2, '0');
}
// Date -> '2026-11-24' usando o horário LOCAL do celular.
// (Não use toISOString(): ele converte para UTC e à noite pode virar o dia seguinte.)
export function paraISO(data: Date): string {
  const ano = data.getFullYear();
  const mes = doisDigitos(data.getMonth() + 1); // getMonth() começa em 0 (janeiro = 0)
  const dia = doisDigitos(data.getDate());
  return `${ano}-${mes}-${dia}`;
}
// '2026-11-24' -> Date (meia-noite no horário local)
export function deISO(iso: string): Date {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}
export function hojeISO(): string {
  return paraISO(new Date());
}
// '2026-11-24' -> '2026-11'
export function mesDe(dataISO: string): string {
  return dataISO.slice(0, 7);
}
export function mesAtual(): string {
  return mesDe(hojeISO());
}
// somarMeses('2026-12', 1) -> '2027-01'; somarMeses('2026-01', -1) -> '2025-12'
export function somarMeses(mes: string, quantidade: number): string {
  const [ano, numeroMes] = mes.split('-').map(Number);
  const data = new Date(ano, numeroMes - 1 + quantidade, 1);
  return `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}`;
}
// '2026-11' -> 'novembro'
export function nomeDoMes(mes: string): string {
  return MESES[Number(mes.slice(5, 7)) - 1];
}
// '2026-11' -> 'Nov 2026'
export function formatarMesCurto(mes: string): string {
  const nome = nomeDoMes(mes);
  return `${nome.charAt(0).toUpperCase()}${nome.slice(1, 3)} ${mes.slice(0, 4)}`;
}
// Título de cada grupo na lista: 'Hoje', 'Ontem' ou '20 de novembro'
export function rotuloDoDia(dataISO: string, hoje: string): string {
  if (dataISO === hoje) return 'Hoje';
  const h = deISO(hoje);
  const ontem = paraISO(new Date(h.getFullYear(), h.getMonth(), h.getDate() - 1));
  if (dataISO === ontem) return 'Ontem';
  const dia = Number(dataISO.slice(8, 10));
  return `${dia} de ${nomeDoMes(mesDe(dataISO))}`;
}
// Texto do campo Data no formulário: 'Hoje, 24/11/2026' ou '20/11/2026'
export function formatarDataCampo(dataISO: string, hoje: string): string {
  const [ano, mes, dia] = dataISO.split('-');
  const texto = `${dia}/${mes}/${ano}`;
  return dataISO === hoje ? `Hoje, ${texto}` : texto;
}
