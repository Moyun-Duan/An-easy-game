// 初始化房间函数

import { Room } from './Room';
import { Lobby } from './Lobby';
import { Kitchen } from './Kitchen';
import { Garden } from './Garden';
import { Ghosthouse } from './Ghosthouse';
import { Pub } from './Pub';

/**
 * 初始化所有房间并建立它们之间的连接
 * @param totalRooms 总房间数（可选，不提供则使用默认的9个房间，最少5个）
 * @returns 返回入口大堂房间和所有房间的列表
 */
export function initializeRooms(totalRooms?: number): { lobby: Room; allRooms: Room[] } {
    // 确保房间数至少为5（5个特殊房间）
    const actualRoomCount = totalRooms && totalRooms >= 5 ? totalRooms : 9;
    
    // 创建特殊房间（必须存在的5个房间）
    const lobby = new Lobby();
    const kitchen = new Kitchen();
    const garden = new Garden();
    const ghosthouse = new Ghosthouse();
    const pub = new Pub();

    // 特殊房间列表
    const specialRooms = [lobby, kitchen, garden, ghosthouse, pub];

    // 普通房间类型列表
    const normalRoomTypes = [
        "Bedroom",
        "Storage Room",
        "Empty Room",
        "Blank Room",
        "Treasure Room",
        "Library",
        "Armory",
        "Dungeon"
    ];

    // 创建额外的普通房间
    const normalRooms: Room[] = [];
    if (actualRoomCount > 5) {
        const normalRoomCount = actualRoomCount - 5;
        for (let i = 0; i < normalRoomCount; i++) {
            // 从 normalRoomTypes 中随机选择一个名称
            const randomType = normalRoomTypes[Math.floor(Math.random() * normalRoomTypes.length)];
            const roomName = normalRoomCount > normalRoomTypes.length 
                ? `${randomType} ${Math.floor(i / normalRoomTypes.length) + 1}`
                : randomType;
            normalRooms.push(new Room(roomName));
        }
        console.log(`Created ${normalRoomCount} normal rooms. Total: ${actualRoomCount} rooms.`);
    }

    // 合并所有房间
    const allRooms = [...specialRooms, ...normalRooms];

    // 将所有房间（特殊 + 普通）一起随机连接，保证连通性
    connectAllRoomsRandomly(allRooms);

    // 返回入口大堂和所有房间列表
    return { lobby, allRooms };
}

/**
 * 将普通房间随机连接到现有房间网络中
 * @param existingRooms 已存在的房间列表
 * @param normalRooms 普通房间列表
 */
/**
 * 将所有房间随机连接，保证至少形成一棵生成树（连通图），并尝试添加若干额外边以增强联通性。
 * 只使用四个方向：west, east, up, down
 */
function connectAllRoomsRandomly(allRooms: Room[]): void {
    const directions = ['west', 'east', 'up', 'down'];

    // 保证连通性的简单方法：对所有房间做生成树连接
    for (let i = 1; i < allRooms.length; i++) {
        const room = allRooms[i];
        // 随机选择一个在 [0, i-1] 的已有房间作为连接目标
        const targetIndex = Math.floor(Math.random() * i);
        const target = allRooms[targetIndex];

        // 在 target 上找到一个空闲方向
        let dirIndex = Math.floor(Math.random() * directions.length);
        let attempts = 0;
        let chosenDir = directions[dirIndex];
        let rev = getReverseDirection(chosenDir);
        while (attempts < directions.length && (target.exits[chosenDir] || room.exits[rev])) {
            dirIndex = (dirIndex + 1) % directions.length;
            chosenDir = directions[dirIndex];
            rev = getReverseDirection(chosenDir);
            attempts++;
        }

        // 如果找到了可用方向，则建立双向连接；否则退回到尝试其它目标
        if (!target.exits[chosenDir] && !room.exits[rev]) {
            target.exits[chosenDir] = room;
            room.exits[rev] = target;
        } else {
            // 如果无法在该 target 建立双方可用的方向，尝试寻找其他 target
            let connected = false;
            for (let t = 0; t < i && !connected; t++) {
                const alt = allRooms[Math.floor(Math.random() * i)];
                for (let d = 0; d < directions.length && !connected; d++) {
                    const ddir = directions[d];
                    const rdir = getReverseDirection(ddir);
                    if (!alt.exits[ddir] && !room.exits[rdir]) {
                        alt.exits[ddir] = room;
                        room.exits[rdir] = alt;
                        connected = true;
                    }
                }
            }
            // 若仍未连接（极小概率），强制单向连接到第0个房间的某个方向
            if (!connected) {
                const fallback = allRooms[0];
                for (let d = 0; d < directions.length; d++) {
                    const ddir = directions[d];
                    const rdir = getReverseDirection(ddir);
                    if (!fallback.exits[ddir]) {
                        fallback.exits[ddir] = room;
                        room.exits[rdir] = fallback;
                        break;
                    }
                }
            }
        }
    }

    // 尝试添加一些额外的随机边以增强互联性（非必要）
    const extraEdges = Math.floor(allRooms.length / 2);
    for (let e = 0; e < extraEdges; e++) {
        const a = Math.floor(Math.random() * allRooms.length);
        const b = Math.floor(Math.random() * allRooms.length);
        if (a === b) continue;
        const roomA = allRooms[a];
        const roomB = allRooms[b];

        // 找一个可用方向把 A 连接到 B
        const dirIdx = Math.floor(Math.random() * directions.length);
        const dir = directions[dirIdx];
        const rev = getReverseDirection(dir);
        if (!roomA.exits[dir] && !roomB.exits[rev]) {
            roomA.exits[dir] = roomB;
            roomB.exits[rev] = roomA;
        }
    }
}

/**
 * 获取反向方向（只支持4个方向）
 * @param direction 方向
 * @returns 反向方向
 */
function getReverseDirection(direction: string): string {
    const reverseMap: { [key: string]: string } = {
        'east': 'west',
        'west': 'east',
        'up': 'down',
        'down': 'up'
    };
    return reverseMap[direction] || direction;
}
