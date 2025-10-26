# 🏰 Adventure - 城堡探险游戏

Homework：一个基于 TypeScript 的命令行界面（CLI）冒险游戏。玩家需要在神秘的城堡中探索，找到被囚禁的公主并安全逃离！

## 📝 作者

产研2025.清风

---
## 🏷️备注
游戏采用模块化设计，包括 class 类名定义、房间结构设定、自定义玩法等核心逻辑是本人手动编写，游戏运行程序的代码是我借助 Copilot 编写的（命令提示词调试了三四次吧），希望有朝一日我能够自己独立写出这样的程序吧

## 📖 游戏背景

你来到了一座古老的城堡，听说公主被囚禁在某个房间里。但城堡中还潜伏着一只危险的怪物！你需要探索城堡，找到公主，并带她从大堂逃离。幸运的是，城堡的花园中藏有一把武器可以帮助你对抗怪物。（自定义玩法，可以吧~）

## 🎮 游戏特性

### 核心功能
- ✅ **随机生成** - 每次游戏，公主和怪物的位置都是随机的（厨房有2倍概率出现公主）
- ✅ **多样房间** - 初始化9个不同的房间可供探索，支持自定义 5-20 个房间，游戏会保证五个特殊房间一定存在
- ✅ **随机连接** - 每次游戏所有房间的连接方式都是随机的，保证连通性
- ✅ **武器系统** - 在花园获得武器来对抗怪物
- ✅ **特殊机制** - 鬼屋会偷走你的武器，酒馆会使你陷入醉酒，公主和怪物可以出现在同一房间（此时只能用武器战胜怪物才能带走公主）⚠️
- ✅ **命令行界面** - 简单直观的文本交互

### 游戏房间（初始9个，支持自定义5-20个）

#### 特殊房间（必定存在的5个）
1. **Lobby（大堂）** - 城堡的唯一出入口
2. **Kitchen（厨房）** - 公主有2倍概率出现在这里
3. **Garden（花园）** - 可以获得武器的地方
4. **Ghosthouse（鬼屋）** - 危险！鬼会偷走你的武器
5. **Pub（酒馆）** - 进入后会陷入醉酒状态，期间遇到公主无法带走，行动三次后醉酒自动解除（可重复醉酒）

#### 普通房间（随机生成，从以下类型中选择）
- **Bedroom（卧室）**
- **Storage Room（储藏室）**
- **Empty Room（空房间）**
- **Blank Room（空白房间）**
- **Treasure Room（宝库）**
- **Library（图书馆）**
- **Armory（军械库）**
- **Dungeon（地牢）**

*注：普通房间数量 = 总房间数 - 5，房间名称从上述类型中随机选择*

## 🎯 游戏目标

1. 探索城堡，找到公主
2. 避开或战胜怪物
3. 带领公主回到大堂（Lobby）逃离城堡

## ⚔️ 武器系统

### 获得武器
- 第一次进入 **Garden（花园）** 时自动获得武器
- 武器只能获得一次

### 使用武器
- 遇到怪物时，如果**有武器**：可以战斗并存活（武器会在战斗中损坏）
- 遇到怪物时，如果**没有武器**：游戏结束

### 失去武器
- 进入 **Ghosthouse（鬼屋）** 时，鬼会偷走你的武器
- 与怪物战斗后，武器会损坏

## 🕹️ 游戏操作

### 运行游戏

```bash
# 使用 tsx 直接运行（推荐）
tsx main.ts

# 或者先编译再运行
tsc
node main.js
```

### 游戏命令

游戏中只有一个命令格式：

```
go <direction>
```

**可用方向：**（游戏只使用4个方向）
- `east` - 向东
- `west` - 向西
- `up` - 向上
- `down` - 向下

**示例：**
```
Enter your command: go east
Enter your command: go up
Enter your command: go west
```

## 🎲 游戏策略

### 推荐策略
1. **先探索安全区域** - 熟悉城堡布局
2. **优先获得武器** - 尽快前往 Garden 获得武器
3. **避开 Ghosthouse** - 如果有武器，避免进入鬼屋
4. **谨慎探索** - 不知道怪物在哪里，要小心
5. **找到公主后** - 记住回到 Lobby 的路线

### 游戏结局

**胜利条件：**
- ✅ 找到公主
- ✅ 带公主返回 Lobby

**失败条件：**
- ❌ 没有武器时遇到怪物

## 💻 技术实现

### 代码结构（模块化设计）

游戏采用模块化设计，主要文件包括：

- **GameStatus.ts** - 游戏状态枚举（PLAYING, WIN, LOSE）
- **Room.ts** - 房间基类
- **Lobby.ts, Kitchen.ts, Garden.ts, Ghosthouse.ts, Pub.ts** - 特殊房间类
- **GameController.ts** - 游戏控制类（Game）
- **initializeRooms.ts** - 房间初始化和随机连接逻辑
- **ConfigLoader.ts** - 配置文件加载器
- **config.json** - 游戏配置文件
- **main.ts** - 游戏入口文件

```typescript
// 游戏状态枚举 (GameStatus.ts)
enum GameStatus {
    PLAYING,  // 游戏进行中
    WIN,      // 胜利
    LOSE      // 失败
}

// 房间基类 (Room.ts)
class Room { ... }

// 特殊房间类
class Lobby extends Room { ... }
class Kitchen extends Room { ... }
class Garden extends Room { ... }  // 有武器系统
class Ghosthouse extends Room { ... }  // 会偷武器
class Pub extends Room { ... }

// 游戏控制类 (GameController.ts)
class Game { ... }
```

### 主要特性

1. **面向对象设计**
   - 使用类继承实现不同类型的房间
   - 封装游戏逻辑在 Game 类中

2. **状态管理**
   - 游戏状态（进行中/胜利/失败）
   - 玩家状态（是否有武器/是否找到公主）
   - 房间状态（是否有怪物/公主/武器）

3. **随机机制**
   - 每次游戏开始时随机放置公主和怪物
   - 保证不会放在 Lobby（大堂）
   - 公主和怪物可能在同一个房间
   - Kitchen（厨房）有2倍概率出现公主
   - 所有房间的连接方式每次游戏都是随机的（保证连通性）

4. **配置系统**
   - 通过 config.json 配置游戏参数
   - 支持用户输入自定义房间数量（5-20个）
   - 普通房间类型可通过配置文件扩展

## 📋 系统要求

### 环境依赖
- Node.js (v14+)
- TypeScript
- tsx（用于直接运行 TypeScript）

### 安装依赖

```bash
# 安装 TypeScript
npm install -g typescript

# 安装 tsx（可选，用于直接运行）
npm install -g tsx

# 安装类型定义
npm install --save-dev @types/node
```

## 🎨 游戏示例

**注意：由于房间连接是随机的，每次游戏的路线都会不同。以下是一个可能的游戏流程示例：**

```text
Do you want to customize the room count? (y/n): n
Loading game configuration...
Created 4 normal rooms. Total: 9 rooms.

Welcome to Adventure - The Castle Exploration Game!
Your mission is to find the princess and escape through the lobby.
Commands: 'go <direction>' (e.g., 'go east')

Welcome to Lobby. There are 2 exits: east, up. The only way to enter or exit the building

Enter your command: go east
Welcome to Garden. There are 2 exits: west, down. A place where you can get weapon to fight with monster
You found a weapon! Now you can fight the monster if you encounter it.
(You have a weapon)

Enter your command: go down
Welcome to Kitchen. There are 3 exits: up, east, west

Enter your command: go east
Welcome to Pub. There are 2 exits: west, down. A place you get drunk and you can't take princess away
You feel dizzy... You're drunk! You need to move 3 times to sober up.
(You have a weapon) (Drunk: 3 moves left)

Enter your command: go down
Welcome to Bedroom. There are 2 exits: up, west
(You have a weapon) (Drunk: 2 moves left)

Enter your command: go west
Welcome to Storage Room. There are 2 exits: east, up
(You have a weapon) (Drunk: 1 move left)

Enter your command: go up
You've found the princess! But you're too drunk to take her with you.
You encountered a monster! But you used your weapon to fight it off!
Your weapon broke during the fight.
Welcome to Ghosthouse. There are 1 exits: down. Your weapon will be stolen by ghost
(You are now sober)

Enter your command: go down
Welcome to Storage Room. There are 2 exits: east, up
(The princess is following you)

Enter your command: go east
Welcome to Bedroom. There are 2 exits: up, west
(The princess is following you)

Enter your command: go up
Welcome to Pub. There are 2 exits: west, down. A place you get drunk and you can't take princess away
You feel dizzy... You're drunk! You need to move 3 times to sober up.
(The princess is following you) (Drunk: 3 moves left)

Enter your command: go west
Welcome to Kitchen. There are 3 exits: up, east, west
(The princess is following you) (Drunk: 2 moves left)

Enter your command: go up
Welcome to Garden. There are 2 exits: west, down. A place where you can get weapon to fight with monster
(The princess is following you) (Drunk: 1 move left)

Enter your command: go west
Welcome to Lobby. There are 2 exits: east, up. The only way to enter or exit the building
Congratulations! You've escaped with the princess! You win!
```

**示例说明：**
- 房间的连接方式每次都是随机的（如 Lobby 可能连接到不同的房间）
- 公主和怪物的位置是随机的（本例中公主和怪物在同一个 Ghosthouse）
- 进入 Pub 会醉酒 3 步，醉酒时无法带走公主
- 武器在与怪物战斗后损坏
- 最终带公主回到 Lobby 获胜

## 🔧 代码特点

- ✅ **良好的代码风格** - 清晰的命名和结构
- ✅ **详细的注释** - 每个方法都有 JSDoc 注释
- ✅ **类型安全** - 充分利用 TypeScript 的类型系统
- ✅ **模块化设计** - 职责清晰的类和方法
- ✅ **易于扩展** - 可以轻松添加新房间和功能


---

**祝你游戏愉快！Good luck finding the princess! 🎮👑**
