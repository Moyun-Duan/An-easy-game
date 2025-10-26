# 模块化代码结构说明

## 📁 文件结构

```
homework-game/
├── GameStatus.ts         # 游戏状态枚举
├── Room.ts              # 房间基类
├── Lobby.ts             # 大堂类
├── Kitchen.ts           # 厨房类
├── Garden.ts            # 花园类
├── Ghosthouse.ts        # 鬼屋类
├── Pub.ts               # 酒馆类
├── initializeRooms.ts   # 房间初始化函数
├── GameController.ts    # 游戏控制器类
├── main.ts              # 主运行文件（入口）
└── game.ts              # 原始文件（可保留作参考）
```

## 🔗 模块依赖关系

```
main.ts
  ├── GameController.ts
  │    ├── GameStatus.ts
  │    ├── Room.ts
  │    ├── Lobby.ts
  │    ├── Kitchen.ts
  │    ├── Garden.ts
  │    ├── Ghosthouse.ts
  │    └── Pub.ts
  └── initializeRooms.ts
       ├── Room.ts
       ├── Lobby.ts
       ├── Kitchen.ts
       ├── Garden.ts
       ├── Ghosthouse.ts
       └── Pub.ts
```

## ▶️ 运行方式

### 使用 tsx（推荐）

```bash
tsx main.ts
```

### 使用 tsc 编译后运行

```bash
# 编译所有 TypeScript 文件
tsc

# 运行编译后的主文件
node main.js
```

## 📝 文件说明

### 1. **GameStatus.ts**
- 定义游戏状态枚举（PLAYING, WIN, LOSE）
- 使用 `export` 导出供其他文件使用

### 2. **Room.ts**
- 房间基类
- 包含所有房间的基本功能
- 其他房间类继承此类

### 3. **Lobby.ts / Kitchen.ts / Garden.ts / Ghosthouse.ts / Pub.ts**
- 各种特定房间类
- 继承自 Room 基类
- 每个类有自己的特殊功能

### 4. **initializeRooms.ts**
- 创建所有房间实例
- 设置房间之间的连接
- 返回大堂和房间列表

### 5. **GameController.ts**
- 核心游戏逻辑
- 处理玩家命令
- 管理游戏状态

### 6. **main.ts** ⭐
- **主入口文件**
- 初始化游戏
- 启动游戏循环
- 处理用户输入

## 🔑 关键概念

### export 和 import

**导出（export）：**
```typescript
// GameStatus.ts
export enum GameStatus {
    PLAYING,
    WIN,
    LOSE
}
```

**导入（import）：**
```typescript
// GameController.ts
import { GameStatus } from './GameStatus';
```

### 模块化优势

✅ **代码组织清晰** - 每个类一个文件
✅ **易于维护** - 修改某个类不影响其他文件
✅ **可复用性高** - 可以在其他项目中重用某个类
✅ **团队协作友好** - 不同成员可以同时编辑不同文件
✅ **便于测试** - 可以单独测试每个模块

## 🎮 游戏运行流程

1. 运行 `tsx main.ts` 或 `node main.js`
2. main.ts 导入所需的模块
3. 调用 initializeRooms() 创建房间
4. 创建 Game 实例
5. 启动游戏循环
6. 玩家输入命令
7. Game 处理命令并更新状态
8. 循环直到游戏结束

## 📦 编译配置

确保您的 `tsconfig.json` 配置正确：

```json
{
    "compilerOptions": {
        "target": "ES2020",
        "module": "CommonJS",
        "outDir": "./dist",
        "rootDir": "./",
        "strict": true,
        "esModuleInterop": true,
        "skipLibCheck": true
    }
}
```

## ✨ 注意事项

1. **保留原文件** - `game.ts` 保留作为参考，不影响模块化代码
2. **路径使用相对路径** - import 时使用 `./FileName`
3. **文件扩展名** - import 时不需要写 `.ts` 扩展名
4. **导出导入要匹配** - export 的名称要和 import 的名称一致

## 🎯 总结

现在您的代码已经完全模块化：
- ✅ 每个类在独立文件中
- ✅ 使用 export/import 管理依赖
- ✅ main.ts 作为唯一的运行入口
- ✅ 代码逻辑完全保持不变

运行 `tsx main.ts` 即可开始游戏！
