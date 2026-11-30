import { Feather } from '@expo/vector-icons';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';
import { router } from 'expo-router';


const ATALHOS = [
  { rotulo: 'Despesa', icone: 'minus', destino: '/despesas' },
  { rotulo: 'Receita', icone: 'plus', destino: '/despesas' },
  { rotulo: 'Relatório', icone: 'bar-chart-2', destino: '/relatorio' },
  { rotulo: 'Meta', icone: 'target', destino: '/relatorio' },
] as const;

const DESPESAS = [
  {
    id: 1, descricao: 'Mercado do mês', categoria: 'Mercado', quando: 'hoje',
    valor: 'R$ 412,30', icone: 'shopping-cart', cor: '#820AD1', fundo: '#EDE3F7',
  },
  {
    id: 2, descricao: 'Gasolina', categoria: 'Transporte', quando: 'ontem',
    valor: 'R$ 150,00', icone: 'truck', cor: '#C2410C', fundo: '#FDEBDD',
  },
] as const;


export default function Home() {




  const insets = useSafeAreaInsets();
  const [ocultos, setOcultos] = useState(false);

   function mostrar(valor: string) {
    return ocultos ? 'R$ ••••' : valor;
  }

  return (
    <ScrollView className="flex-1 bg-fundo">
      {/* ===== 1. Faixa roxa ===== */}
      <View
        className="h-52 rounded-b-[32px] bg-roxo px-5"
        style={{ paddingTop: insets.top + 12 }}
      >
        <View className="flex-row items-center">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-white/20">
            <Text className="text-base font-bold text-white">RS</Text>
          </View>

          <View className="ml-3 flex-1">
            <Text className="text-sm text-white/80">Olá,</Text>
            <Text className="text-xl font-bold text-white">Randerson</Text>
          </View>

          <Pressable
          
            onPress={() => setOcultos(!ocultos)}
            className="h-12 w-12 items-center justify-center rounded-full bg-white/15"
          >
            {/* O ícone também muda conforme o estado:
                valores escondidos -> olho riscado ('eye-off')
                valores aparecendo -> olho normal ('eye') */}
            <Feather name={ocultos ? 'eye-off' : 'eye'} size={22} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>

      

            {/* ===== 2. Cartão do saldo ===== */}
      <View className="mx-5 -mt-24 rounded-3xl bg-white p-5 shadow-sm">
        <View className="flex-row items-center justify-between">
          <Text className="text-base text-apoio">Sobrou em novembro</Text>
          <View className="rounded-full bg-lavanda px-3 py-1">
            <Text className="text-sm font-semibold text-roxo">Nov 2026</Text>
          </View>
        </View>

                <Text className="mt-2 text-4xl font-extrabold text-texto">
          {mostrar('R$ 1.240,50')}
        </Text>

        <View className="mt-4 flex-row gap-3">
          <View className="flex-1 rounded-2xl bg-fundo p-3">
            <View className="flex-row items-center gap-1">
              <Feather name="arrow-up" size={14} color="#0F7A4D" />
              <Text className="text-sm text-apoio">Entrou</Text>
            </View>
                        <Text className="mt-1 text-lg font-bold text-receita">
              {mostrar('R$ 3.800,00')}
            </Text>
          </View>

          <View className="flex-1 rounded-2xl bg-fundo p-3">
            <View className="flex-row items-center gap-1">
              <Feather name="arrow-down" size={14} color="#C2410C" />
              <Text className="text-sm text-apoio">Saiu</Text>
            </View>
                        <Text className="mt-1 text-lg font-bold text-despesa">
              {mostrar('R$ 2.559,50')}
            </Text>
          </View>
        </View>

                <View className="mt-4">
          <View className="mb-2 flex-row justify-between">
                        <Text className="text-sm text-apoio">
              Meta do mês: {mostrar('R$ 3.000,00')}
            </Text>
            <Text className="text-sm font-bold text-roxo">85%</Text>
          </View>

          <View className="h-2.5 overflow-hidden rounded-full bg-lavanda">
            <View className="h-full rounded-full bg-roxo" style={{ width: '85%' }} />
          </View>
        </View>
      </View>

            {/* ===== 4. Atalhos ===== */}
      <View className="mt-6 flex-row justify-around px-3">
        {ATALHOS.map((atalho) => (
          <Pressable
            key={atalho.rotulo}
            onPress={() => router.push(atalho.destino)}
            className="items-center"
          >
            <View className="h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
              <Feather name={atalho.icone} size={24} color="#820AD1" />
            </View>
            <Text className="mt-2 text-sm font-semibold text-texto">{atalho.rotulo}</Text>
          </Pressable>
        ))}
      </View>

            {/* ===== 5. Últimas despesas ===== */}
      <View className="mt-8 px-5 pb-10">
        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-xl font-bold text-texto">Últimas despesas</Text>
                    <Pressable onPress={() => router.push('/despesas')}>
            <Text className="text-base font-semibold text-roxo">Ver todas</Text>
          </Pressable>
        </View>

        <View className="rounded-3xl bg-white px-4 shadow-sm">
          {DESPESAS.map((d, i) => (
            <View
              key={d.id}
              className={`flex-row items-center py-3 ${i > 0 ? 'border-t border-borda' : ''}`}
            >
              <View
                className="mr-4 h-12 w-12 items-center justify-center rounded-2xl"
                style={{ backgroundColor: d.fundo }}
              >
                <Feather name={d.icone} size={22} color={d.cor} />
              </View>

              <View className="flex-1">
                <Text className="text-base font-semibold text-texto">{d.descricao}</Text>
                <Text className="text-sm text-apoio">
                  {d.categoria} · {d.quando}
                </Text>
              </View>

                            <Text className="text-base font-bold text-texto">- {mostrar(d.valor)}</Text>
            </View>
          ))}
        </View>
      </View>
      
      
    </ScrollView>
  );
}