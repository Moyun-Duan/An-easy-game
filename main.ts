// 主运行文件 - 城堡探险游戏入口

import { Game } from './GameController';
import { initializeRooms } from './initializeRooms';
import { ConfigLoader } from './ConfigLoader';
import * as readline from 'readline';

/**
 * 启动游戏的主函数
 * 负责初始化游戏并运行主游戏循环
 */
function startGame(): void {
    // 创建配置加载器
    const configLoader = new ConfigLoader();
    
    // 设置命令行输入输出接口
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    // 显示游戏欢迎信息
    console.log("=".repeat(60));
    console.log("Welcome to Adventure - The Castle Exploration Game!");
    console.log("=".repeat(60));
    console.log("Your mission is to find the princess and escape through the lobby.");
    console.log("");

    // 询问用户是否要自定义房间数量
    rl.question("Do you want to customize the number of rooms? (y/n, default: n): ", (answer) => {
        const customize = answer.toLowerCase().trim() === 'y';
        
        if (customize) {
            // 用户选择自定义
            const config = configLoader.getGameConfig();
            rl.question(`Enter number of rooms (${config.minRooms}-${config.maxRooms}, default: ${config.roomCount}): `, (roomInput) => {
                let roomCount: number;
                
                if (roomInput.trim() === '') {
                    // 用户直接回车，使用配置文件默认值
                    roomCount = config.roomCount;
                    console.log(`Using default: ${roomCount} rooms`);
                } else {
                    // 用户输入了数字
                    const userCount = parseInt(roomInput);
                    if (isNaN(userCount)) {
                        console.log(`Invalid input. Using default: ${config.roomCount} rooms`);
                        roomCount = config.roomCount;
                    } else {
                        // 使用用户输入覆盖配置
                        const userConfig = configLoader.getGameConfig(userCount);
                        roomCount = userConfig.roomCount;
                    }
                }
                
                // 启动游戏
                initializeAndStartGame(roomCount, rl);
            });
        } else {
            // 使用配置文件默认值
            const config = configLoader.getGameConfig();
            console.log(`Using default configuration: ${config.roomCount} rooms`);
            initializeAndStartGame(config.roomCount, rl);
        }
    });
}

/**
 * 初始化并启动游戏
 * @param roomCount 房间总数
 * @param rl readline 接口
 */
function initializeAndStartGame(roomCount: number, rl: readline.Interface): void {
    console.log("");
    console.log("=".repeat(60));
    console.log("Game is starting...");
    console.log("Commands: 'go <direction>' (e.g., 'go east')");
    console.log("=".repeat(60));
    console.log("");

    // 使用指定数量初始化房间
    const { lobby, allRooms } = initializeRooms(roomCount);

    // 初始化游戏
    const game = new Game(lobby, allRooms);
    
    // 显示起始房间信息
    game.getCurrentRoom().info();

    /**
     * 游戏主循环
     * 不断接收并处理玩家输入，直到游戏结束
     */
    function gameLoop() {
        // 等待玩家输入命令
        rl.question("Enter your command: ", (command: string) => {
            // 处理玩家输入的命令
            game.processCommand(command);

            // 检查游戏是否结束
            if (game.isGameOver()) {
                console.log("\nThank you for playing!");
                rl.close();
                return;
            }

            // 继续游戏循环
            gameLoop();
        });
    }

    // 开始游戏循环
    gameLoop();
}

// 启动游戏
if (require.main === module) {
    startGame();
}
