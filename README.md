# MegaBonk 3D

Um jogo de sobrevivência 3D inspirado em Megabonk, desenvolvido com React, Three.js e React Three Fiber. Sobreviva a ondas infinitas de inimigos, evolua seu personagem e teste suas habilidades!

## 🎮 Características

### Personagens Únicos
Cada personagem possui forma geométrica única, estatísticas diferentes, passiva exclusiva e habilidade inicial:

- **Cubo** 🟥
  - Passiva: Resistência Sólida (15% redução de dano)
  - Habilidade: Projétil Cubic (cubos que ricocheteiam)
  - Estatísticas: Alta vida e dano balanceado

- **Esfera** 🔵
  - Passiva: Mobilidade Fluida (25% velocidade aumentada)
  - Habilidade: Órbitas Giratórias (esferas orbitais)
  - Estatísticas: Alta velocidade, vida menor

- **Pirâmide** 🟢
  - Passiva: Precisão Apical (20% chance de crítico 2x)
  - Habilidade: Laser Perfurante (atravessa inimigos)
  - Estatísticas: Alto dano, velocidade média

- **Toroide** 🟡
  - Passiva: Regeneração Circular (2 HP/segundo)
  - Habilidade: Anel Explosivo (onda expansiva)
  - Estatísticas: Vida muito alta, dano menor

### Dificuldades

- **Fácil**: Ideal para iniciantes (70% HP/dano inimigos, 120% XP)
- **Normal**: Experiência balanceada
- **Difícil**: Desafio intenso (150% HP inimigos, 130% dano)
- **Extremo**: Para verdadeiros mestres (200% HP inimigos, 160% dano)

### Mecânicas do Jogo

#### Sistema de Combate
- Habilidades automáticas que disparam periodicamente
- Diferentes tipos de projéteis (perfurantes, ricocheteantes, orbitais)
- Sistema de colisão e dano
- Inimigos com diferentes tipos e comportamentos

#### Sistema de Progressão
- Colete XP dos inimigos derrotados
- Suba de nível e escolha upgrades poderosos
- Desbloqueie novas habilidades
- Melhore estatísticas (vida, dano, velocidade, etc.)

#### Tipos de Inimigos
- **Básico** (Esfera vermelha): Inimigo padrão
- **Rápido** (Cone verde): Veloz mas frágil
- **Tanque** (Cubo azul): Lento mas resistente
- **Elite** (Octaedro roxo): Poderoso e perigoso

#### Upgrades Disponíveis

**Melhorias de Estatísticas:**
- Vida Máxima +20
- Velocidade +15%
- Dano +20%
- Velocidade de Projéteis +25%
- Recarga -15%
- Projétil Extra
- Área de Efeito +30%
- Alcance de Coleta +40%
- Roubo de Vida (5%)
- Espinhos (30% reflexão)

**Novas Habilidades:**
- Barragem de Foguetes
- Corrente de Raios
- Campo de Força
- Buraco Negro
- Distorção Temporal

## 🎯 Controles

- **WASD** - Movimentação do personagem
- **ESC** - Pausar/Retomar jogo
- **Mouse** - Interagir com menus e upgrades

## 🚀 Como Jogar

### Instalação

```bash
# Instalar dependências
npm install

# Iniciar o jogo em modo desenvolvimento
npm run dev

# Build para produção
npm run build
```

### Acessar o Jogo

Após executar `npm run dev`, abra seu navegador em `http://localhost:3000`

### Objetivo

Sobreviva o máximo de tempo possível derrotando ondas infinitas de inimigos que ficam progressivamente mais difíceis!

## 🛠️ Tecnologias Utilizadas

- **React** - Framework UI
- **Three.js** - Renderização 3D
- **React Three Fiber** - React renderer para Three.js
- **@react-three/drei** - Helpers úteis para R3F
- **Zustand** - Gerenciamento de estado global
- **Vite** - Build tool e dev server

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── MainMenu.jsx    # Menu principal
│   ├── Game.jsx        # Componente principal do jogo 3D
│   ├── Player.jsx      # Personagem jogável
│   ├── Enemy.jsx       # Inimigos
│   ├── Projectile.jsx  # Projéteis
│   ├── XPOrb.jsx       # Orbs de experiência
│   ├── HUD.jsx         # Interface do jogo
│   ├── LevelUpScreen.jsx    # Tela de level up
│   ├── GameOverScreen.jsx   # Tela de game over
│   └── PauseScreen.jsx      # Tela de pausa
├── data/               # Dados do jogo
│   ├── characters.js   # Definições de personagens
│   └── abilities.js    # Habilidades e upgrades
├── store/              # Estado global
│   └── gameStore.js    # Store Zustand
├── App.jsx             # Componente raiz
└── main.jsx            # Ponto de entrada

```

## 🎨 Gráficos

O jogo utiliza formas geométricas simples para todos os elementos:
- Personagens: Cubo, Esfera, Cone, Toroide
- Inimigos: Esfera, Cone, Cubo, Octaedro
- Projéteis: Cubos pequenos com efeitos de emissão
- Arena: Plano com grid visual

## 💡 Dicas de Gameplay

1. **Escolha o personagem certo**: Cada personagem tem um estilo de jogo diferente
2. **Balance upgrades**: Não foque apenas em dano, sobrevivência é importante
3. **Movimento é vida**: Use a alta mobilidade para evitar dano
4. **Priorize área**: Upgrades de área e projéteis extras são muito poderosos
5. **Gerencie XP**: Fique próximo dos orbs de XP para coletar rapidamente

## 🐛 Troubleshooting

### O jogo não inicia
- Verifique se as dependências foram instaladas: `npm install`
- Limpe o cache: `rm -rf node_modules && npm install`

### Performance baixa
- Reduza o número de inimigos na tela
- Feche outras abas do navegador
- Use navegadores modernos (Chrome, Firefox, Edge)

### Erros no console
- Verifique se todas as dependências estão instaladas
- Certifique-se de estar usando Node.js versão 16 ou superior

## 📄 Licença

Este projeto é um clone educacional criado para demonstração de tecnologias web 3D.

## 🎮 Desenvolvido com ❤️

Divirta-se jogando MegaBonk 3D!
