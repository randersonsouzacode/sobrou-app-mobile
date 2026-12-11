/** converte centavos (interiro) em texto no formato brasileiro */
/** formatarMoeda(124050) -> 'R$1.240,50 */
export function formatarMoeda (centavos: number): string {

    const negativo = centavos < 0;
    const absoluto = Math.abs(Math.round(centavos));

    const reais = Math.floor(absoluto/100);
    const restoCentavos = absoluto % 100;
    /** coloca um ponto a cada 3 digitos, da direita para a esquerda */

const reaisComPontos = reais.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const texto = `R$ ${reaisComPontos},${restoCentavos.toString().padStart(2, '0')}`;

return negativo ? `-${texto}` : texto;


}

//Igual ao formatarMoeda, mas sem o 'R$' (para o campo grande de valor)
export function formatarSemSimbolo(centavos: number): string {
    return formatarMoeda(centavos).replace('R$','');
}
/**Esconde o valor quando o usuario toca no "olho" da tela Inicio */

export function exibirValor(centavos: number, oculto:boolean): string {
    return oculto ? 'R$ ••••' : formatarMoeda(centavos);
}

/**Pega o que a pessoa digitou e devolve centavos */
//Funciona como caixa eletronica: '4' -> 4 (R$ 0,04);
export function digitosParaCentavos(texto: string): number {
    const somenteDigitos = texto.replace (/\D/g, '');
    if (somenteDigitos === '') return 0;
// Limita a 11 dígitos (até R$ 999.999.999,99): o que passar disso é ignorado
return parseInt(somenteDigitos.slice(0, 11), 10);
}

