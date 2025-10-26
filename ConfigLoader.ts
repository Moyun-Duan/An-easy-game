// 配置加载器

import * as fs from 'fs';
import * as path from 'path';

/**
 * 游戏配置接口
 */
export interface GameConfig {
    roomCount: number;
    minRooms: number;
    maxRooms: number;
}

/**
 * 配置加载器类
 * 负责从 JSON 文件加载配置，并支持用户输入覆盖
 */
export class ConfigLoader {
    private static DEFAULT_CONFIG_PATH = path.join(__dirname, 'config.json');
    private config: any;

    constructor(configPath?: string) {
        this.config = this.loadConfig(configPath || ConfigLoader.DEFAULT_CONFIG_PATH);
    }

    /**
     * 从 JSON 文件加载配置
     * @param configPath 配置文件路径
     * @returns 配置对象
     */
    private loadConfig(configPath: string): any {
        try {
            const configFile = fs.readFileSync(configPath, 'utf-8');
            return JSON.parse(configFile);
        } catch (error) {
            console.warn(`Warning: Could not load config file from ${configPath}`);
            console.warn('Using default configuration...');
            return this.getDefaultConfig();
        }
    }

    /**
     * 获取默认配置（如果配置文件不存在）
     * @returns 默认配置对象
     */
    private getDefaultConfig(): any {
        return {
            game: {
                roomCount: 9,
                minRooms: 5,
                maxRooms: 20
            },
            rooms: {
                special: {
                    lobby: 1,
                    kitchen: 1,
                    garden: 1,
                    ghosthouse: 1,
                    pub: 1
                },
                normal: {
                    bedroom: 1,
                    storageRoom: 1,
                    emptyRoom: 1,
                    blankRoom: 1
                }
            }
        };
    }

    /**
     * 获取游戏配置
     * @param userRoomCount 用户输入的房间数量（可选，用于覆盖配置文件）
     * @returns 游戏配置
     */
    public getGameConfig(userRoomCount?: number): GameConfig {
        const config = this.config.game;
        
        // 如果用户提供了房间数量，使用用户输入覆盖配置
        if (userRoomCount !== undefined) {
            return {
                roomCount: this.validateRoomCount(userRoomCount, config.minRooms, config.maxRooms),
                minRooms: config.minRooms,
                maxRooms: config.maxRooms
            };
        }

        // 否则使用配置文件中的值
        return {
            roomCount: config.roomCount,
            minRooms: config.minRooms,
            maxRooms: config.maxRooms
        };
    }

    /**
     * 验证房间数量是否在有效范围内
     * @param count 房间数量
     * @param min 最小值
     * @param max 最大值
     * @returns 验证后的房间数量
     */
    private validateRoomCount(count: number, min: number, max: number): number {
        if (count < min) {
            console.warn(`Room count ${count} is too small. Using minimum: ${min}`);
            return min;
        }
        if (count > max) {
            console.warn(`Room count ${count} is too large. Using maximum: ${max}`);
            return max;
        }
        return count;
    }

    /**
     * 获取特殊房间数量（必须存在的房间）
     * @returns 特殊房间数量
     */
    public getSpecialRoomCount(): number {
        const specialRooms = this.config.rooms.special;
        return Object.values(specialRooms).reduce((sum: number, count: any) => sum + count, 0);
    }
}
