// Game 类 - 游戏控制器

import { GameStatus } from './GameStatus';
import { Room } from './Room';
import { Lobby } from './Lobby';
import { Kitchen } from './Kitchen';
import { Garden } from './Garden';
import { Ghosthouse } from './Ghosthouse';
import { Pub } from './Pub';

/**
 * 游戏主控制类
 * 负责管理游戏状态、处理玩家命令和控制游戏流程
 */
export class Game {
    // 玩家当前所在的房间
    private currentRoom: Room;
    // 当前游戏状态
    private status: GameStatus = GameStatus.PLAYING;
    // 是否已经找到公主
    private hasPrincess: boolean = false;
    // 存储城堡中的所有房间
    private allRooms: Room[] = [];
    // 玩家是否拥有武器
    private hasWeapon: boolean = false;
    // 玩家是否处于醉酒状态
    private isDrunk: boolean = false;
    // 醉酒状态剩余的移动次数（移动3次后自动解除）
    private drunkMovesLeft: number = 0;

    /**
     * 游戏初始化
     * @param startingRoom 游戏开始的房间（通常是大堂）
     */
    constructor(startingRoom: Room, allRooms: Room[]) {
        this.currentRoom = startingRoom;
        this.allRooms = allRooms;
        // 初始化游戏（放置公主和怪物）
        this.setupGame();
    }

    /**
     * 初始化游戏，随机放置公主和怪物
     */
    private setupGame(): void {
        // 重置所有房间状态
        this.allRooms.forEach(room => {
            room.setHasPrincess(false);
            room.setHasMonster(false);
        });

        // 随机选择一个放置公主的房间（不能是大堂）
        // Kitchen 出现公主的概率是其他房间的两倍
        const possiblePrincessRooms = this.allRooms.filter(r => !(r instanceof Lobby));
        
        // 创建加权列表：Kitchen 出现两次，其他房间出现一次
        const weightedRooms: Room[] = [];
        possiblePrincessRooms.forEach(room => {
            if (room instanceof Kitchen) {
                // Kitchen 添加两次，使其概率翻倍
                weightedRooms.push(room);
                weightedRooms.push(room);
            } else {
                weightedRooms.push(room);
            }
        });
        
        // 从加权列表中随机选择
        const princessRoom = weightedRooms[Math.floor(Math.random() * weightedRooms.length)];
        princessRoom.setHasPrincess(true);

        // 随机选择一个放置怪物的房间（不能是大堂，可以和公主在同一个房间）
        const possibleMonsterRooms = this.allRooms.filter(r => !(r instanceof Lobby));
        const monsterRoom = possibleMonsterRooms[Math.floor(Math.random() * possibleMonsterRooms.length)];
        monsterRoom.setHasMonster(true);
    }

    /**
     * 处理玩家输入的命令
     * @param command 玩家输入的命令字符串
     */
    public processCommand(command: string): void {
        // 将命令转换为小写并分割
        const parts = command.toLowerCase().trim().split(" ");
        
        // 验证命令格式
        if (parts.length !== 2 || parts[0] !== "go") {
            console.log("Invalid command. Please use 'go <direction>'");
            return;
        }

        const direction = parts[1];
        // 检查是否存在该方向的出口
        if (!this.currentRoom.exits[direction]) {
            console.log(`There is no exit in direction: ${direction}`);
            return;
        }

        // 移动到新房间
        this.currentRoom = this.currentRoom.exits[direction];
        
        // 如果处于醉酒状态，减少剩余移动次数
        if (this.isDrunk) {
            this.drunkMovesLeft--;
            console.log(`You stumble forward... (${this.drunkMovesLeft} moves until you sober up)`);
            
            // 检查是否解除醉酒状态
            if (this.drunkMovesLeft <= 0) {
                this.isDrunk = false;
                console.log("You finally sobered up!");
            }
        }
        
        // 检查是否进入了 Pub，进入醉酒状态（可以重复醉酒）
        if (this.currentRoom instanceof Pub) {
            if (this.isDrunk) {
                // 已经醉酒，重置醉酒计数器
                this.drunkMovesLeft = 3;
                console.log("You drank even more! Your drunk state has been reset to 3 moves!");
            } else {
                // 第一次醉酒
                this.isDrunk = true;
                this.drunkMovesLeft = 3;
                console.log("You drank too much! You are now drunk and can't bring the princess with you for 3 moves!");
            }
        }
        
        // 检查是否进入了 Garden，尝试获得武器
        if (this.currentRoom instanceof Garden && !this.hasWeapon) {
            if (this.currentRoom.canGetWeapon()) {
                this.hasWeapon = true;
                this.currentRoom.takeWeapon();
                console.log("You found a weapon! Now you can fight the monster if you encounter it.");
            }
        }
        
        // 检查是否进入了 Ghosthouse，武器会被偷走
        if (this.currentRoom instanceof Ghosthouse && this.hasWeapon) {
            this.hasWeapon = false;
            console.log("Oh no! The ghost stole your weapon!");
        }
        
        // 检查特殊情况：遇到怪物和公主
        const hasMonster = this.currentRoom.checkForMonster();
        const hasPrincess = this.currentRoom.checkForPrincess();
        
        // 情况1：公主和怪物都在这个房间
        if (hasMonster && hasPrincess && !this.hasPrincess) {
            console.log("The princess was caught by the monster!");
            if (this.hasWeapon) {
                // 有武器，可以打败怪物并救出公主
                console.log("You used your weapon to defeat the monster and save the princess!");
                this.hasWeapon = false; // 武器在战斗中用完了
                console.log("Your weapon broke during the fight.");
                this.hasPrincess = true;
                console.log("The princess will follow you. Now find your way back to the lobby to escape!");
                // 清除怪物
                this.currentRoom.setHasMonster(false);
            } else {
                // 没有武器，无法救出公主，游戏结束
                console.log("You cannot save princess from the monster without a weapon! Game Over.");
                this.status = GameStatus.LOSE;
                return;
            }
        }
        // 情况2：只有怪物（没有公主或已经救出公主）
        else if (hasMonster) {
            if (this.hasWeapon) {
                // 有武器，可以战斗并存活
                console.log("You encountered a monster! But you used your weapon to fight it off!");
                this.hasWeapon = false; // 武器在战斗中用完了
                console.log("Your weapon broke during the fight.");
            } else {
                // 没有武器，游戏结束
                console.log("Oh no! You've encountered a monster without a weapon! Game Over.");
                this.status = GameStatus.LOSE;
                return;
            }
        }
        // 情况3：只有公主（没有怪物）
        else if (hasPrincess && !this.hasPrincess) {
            if (this.isDrunk) {
                // 醉酒状态下无法带走公主
                console.log("You found the princess! But you are too drunk to bring her with you...");
            } else {
                // 正常状态下可以带走公主
                console.log("You've found the princess! She will follow you. Now find your way back to the lobby to escape!");
                this.hasPrincess = true;
            }
        }

        // 检查特殊情况：带着公主回到大堂（胜利条件）
        if (this.hasPrincess && this.currentRoom instanceof Lobby) {
            console.log("Congratulations! You've escaped with the princess! You win!");
            this.status = GameStatus.WIN;
            return;
        }

        // 显示当前房间信息
        this.currentRoom.info();
        
        // 显示玩家当前状态
        if (this.hasWeapon) {
            console.log("(You have a weapon)");
        }
        if (this.hasPrincess) {
            console.log("(The princess is following you)");
        }
        if (this.isDrunk) {
            console.log(`(You are drunk - ${this.drunkMovesLeft} moves until sober)`);
        }
    }

    /**
     * 检查游戏是否结束
     * @returns 如果游戏结束返回true（胜利或失败），否则返回false
     */
    public isGameOver(): boolean {
        return this.status !== GameStatus.PLAYING;
    }

    /**
     * 获取当前房间
     * @returns 返回玩家当前所在的房间
     */
    public getCurrentRoom(): Room {
        return this.currentRoom;
    }
}
