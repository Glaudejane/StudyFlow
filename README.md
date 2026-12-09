# StudyFlow 📚

Aplicativo mobile de organização de estudos, com trilhas de aprendizado interativas, cronômetro de foco (Pomodoro), gamificação por XP e níveis, e conta com login e sincronização na nuvem.

## 🚀 Funcionalidades
- Login, cadastro e recuperação de senha por e-mail (com código)
- Progresso sincronizado com a nuvem: dá para entrar em outro aparelho e continuar de onde parou, e o app também funciona sem internet
- Quatro trilhas de estudo, cada uma com 20 módulos: Inglês, Python, Inteligência Artificial e Apps Práticos
- Lições com texto, dica de IA e quiz (+50 XP por acerto)
- Gamificação: XP, nível, sequência de dias, tempo estudado, trilhas concluídas e 9 conquistas no Perfil
- Timer Pomodoro configurável (foco de 15, 25 ou 45 min; pausa de 5, 10 ou 15 min), com música lo-fi, troca automática entre foco e pausa, parada após 4 ciclos e um robozinho animado que avisa em qualquer tela
- Tela de boas-vindas (nome e avatar) e edição de perfil
- Calendário da semana na Home com os dias da sequência atual

## 🧠 Tecnologias
- React Native + Expo (SDK 57), em JavaScript
- React Navigation (abas + pilha de telas)
- Supabase (autenticação e banco de dados, com Row Level Security)
- AsyncStorage (dados locais e sessão)
- expo-audio (música e alarme do Timer)

## 📂 Estrutura do projeto
- `screens/`: telas do app (Home, Timer, Tarefas, Perfil, Login, boas-vindas e trilhas de estudo)
- `navigation/`: configuração de navegação e decisão entre login, boas-vindas e app
- `context/`: estados compartilhados (sessão de login e avisos do robozinho)
- `services/`: conexão com o Supabase e sincronização do progresso
- `assets/`: ícones, splash e arquivos de áudio

## 🔐 Configuração do Supabase
O app precisa de um projeto no Supabase com duas tabelas, ambas com Row Level Security:
- `perfis`
- `licoes_concluidas`

Crie um arquivo `.env` na raiz do projeto com estas duas variáveis (use os valores do seu próprio projeto):
```
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```
O `.env` está no `.gitignore` e nunca deve ser enviado ao Git. Use somente a chave pública (publishable) no app, nunca a chave secreta.

## ▶️ Como rodar
```bash
npm install
npx expo start -c
```
No terminal, pressione `i` para abrir o simulador do iPhone (precisa de um Mac com Xcode).

Observações:
- O Expo Go do celular pode não abrir este projeto, porque a SDK 57 é incompatível com a versão atual do aplicativo.
- O app ainda não foi testado no Android.

## 💡 O que aprendi
- Desenvolvimento mobile com React Native e Expo
- Gerenciamento de estado e navegação entre telas
- Persistência de dados local com AsyncStorage
- Autenticação e sincronização de dados com Supabase
- Boas práticas de Git (branches, commits, merge) em um fluxo de trabalho real