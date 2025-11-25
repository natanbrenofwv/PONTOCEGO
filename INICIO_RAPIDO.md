# 🚀 Início Rápido - Ponto Cego

## Executar o Projeto

### Opção 1: Expo Go (Mais Fácil)

1. **Instale o Expo Go no seu celular**
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Inicie o servidor**
   ```bash
   cd PontoCego
   npm start
   ```

3. **Escaneie o QR Code**
   - Android: Use o app Expo Go
   - iOS: Use a câmera nativa do iPhone

### Opção 2: Emulador Android

1. **Instale Android Studio** (se ainda não tiver)
   - [Download Android Studio](https://developer.android.com/studio)

2. **Crie um emulador Android**
   - Abra Android Studio > Device Manager > Create Device

3. **Execute o projeto**
   ```bash
   cd PontoCego
   npm run android
   ```

### Opção 3: Simulador iOS (apenas macOS)

1. **Instale Xcode** (se ainda não tiver)
   - [Download Xcode](https://apps.apple.com/app/xcode/id497799835)

2. **Execute o projeto**
   ```bash
   cd PontoCego
   npm run ios
   ```

### Opção 4: Web Browser

```bash
cd PontoCego
npm run web
```

## 📱 Testando Recursos de Acessibilidade

### No Android (TalkBack)

1. Vá em **Configurações** > **Acessibilidade** > **TalkBack**
2. Ative o TalkBack
3. Gestos básicos:
   - Toque simples: Selecionar
   - Toque duplo: Ativar
   - Deslizar para direita/esquerda: Navegar

### No iOS (VoiceOver)

1. Vá em **Ajustes** > **Acessibilidade** > **VoiceOver**
2. Ative o VoiceOver
3. Gestos básicos:
   - Toque simples: Selecionar
   - Toque duplo: Ativar
   - Deslizar para direita/esquerda: Navegar

## 🎯 Fluxo de Uso do App

1. **Tela Inicial**
   - Toque no botão "Procurar Ônibus"

2. **Busca de Ônibus**
   - Digite o número do ônibus (ex: 431, 666, 101, 202)
   - Ou navegue pela lista
   - Toque em "Selecionar"

3. **Timer do Ônibus**
   - Veja o tempo restante
   - Ouça os alertas automáticos
   - Toque em "Alerta" para repetir

## 🔧 Solução de Problemas

### Erro ao iniciar o projeto

```bash
# Limpe o cache
npm start -- --clear

# Ou reinstale as dependências
rm -rf node_modules
npm install
npm start
```

### App não conecta no Expo Go

1. Certifique-se de que o celular e o computador estão na mesma rede Wi-Fi
2. Tente usar a opção "Tunnel" em vez de "LAN"
   ```bash
   npm start -- --tunnel
   ```

### Voz não funciona

- Certifique-se de que o volume do dispositivo está ligado
- Verifique as permissões de acessibilidade
- Em alguns emuladores, a síntese de voz pode não funcionar

## 📝 Próximos Passos

1. ✅ Execute o projeto
2. ✅ Teste com TalkBack/VoiceOver
3. 📖 Leia o README.md completo
4. 🛠️ Consulte DESENVOLVIMENTO.md para personalizar
5. 🚀 Adicione suas próprias rotas de ônibus

## 💡 Dicas

- **Teste em dispositivo real** sempre que possível para melhor experiência de acessibilidade
- **Volume alto** para ouvir bem os feedbacks de voz
- **Modo escuro** já está ativado por padrão
- **Vibração** funciona melhor em dispositivos físicos

---

**Pronto para começar! 🎉**
