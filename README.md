# Aura (Projeto de Estudo)

Este é um projeto de estudo em React Native/Expo. A intenção é aprender e testar ideias, por isso você vai encontrar código bagunçado, rascunhos e coisas que podem não fazer muito sentido ainda.

## Sobre

- Estrutura, nomes de arquivos e componentes podem mudar a qualquer momento.
- Há experimentos com geolocalização, navegação e componentes customizados.
- Commits podem conter testes rápidos e código temporário.
- Testando a velocidade do MMKV, que utiliza nitro modules para usufruir do código em C++.
- Usando FlashList para substituir a FlatList que é mal otimizada.

## Como rodar

1. Instale as dependências:
   ```bash
   npm i
   ```
2. Inicie o app:
   ```bash
   npm run android (nitro modules não rodava em expo go)
   ```
3. Conecte o emulador ou dispositivo por usb.

## Componentes

- AuraButton -> Inspirado no duolingo, possui animação de pressIn, pressOut e camadas de cor.
- AuraTabBar -> Inspirada no nubank, tabs fluantes com animação suave e icones personalizados de acordo com o intuito do app.

## Tecnologias

- React Native
- Expo (Location, Linking)
- Expo Router
- MMKV (Nitro Modules) -> Substituindo o AsyncStorage
- FlashList

Sinta-se à vontade para explorar, ajustar e remover o que não fizer sentido. O objetivo é aprender praticando.