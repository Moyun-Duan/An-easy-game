// 房间基类

/**
 * 房间基类
 * 所有特定类型的房间都继承自这个基类
 */
export class Room {
    // 房间名称
    public name: string;
    // 房间出口映射表，键为方向（east、west、up、down），值为相连的房间
    public exits: { [direction: string]: Room } = {};
    // 标记房间是否有公主（默认没有）
    protected hasPrincess: boolean = false;
    // 标记房间是否有怪物（默认没有）
    protected hasMonster: boolean = false;

    constructor(name: string) {
        this.name = name;
    }

    /**
     * 显示房间信息
     * 包括房间名称和所有可用的出口方向
     */
    info(): void {
        console.log(`Welcome to ${this.name}. There are ${Object.keys(this.exits).length} exits: ${Object.keys(this.exits).join(", ")}`);
    }

    /**
     * 设置房间的出口
     * @param exits 出口方向和对应的房间映射
     */
    setExits(exits: { [direction: string]: Room }): void {
        this.exits = exits;
    }

    /**
     * 设置房间是否有公主
     * @param value true表示有公主，false表示没有
     */
    setHasPrincess(value: boolean): void {
        this.hasPrincess = value;
    }

    /**
     * 设置房间是否有怪物
     * @param value true表示有怪物，false表示没有
     */
    setHasMonster(value: boolean): void {
        this.hasMonster = value;
    }

    /**
     * 检查房间是否有公主
     * @returns 如果房间有公主返回true，否则返回false
     */
    checkForPrincess(): boolean {
        return this.hasPrincess;
    }

    /**
     * 检查房间是否有怪物
     * @returns 如果房间有怪物返回true，否则返回false
     */
    checkForMonster(): boolean {
        return this.hasMonster;
    }
}
