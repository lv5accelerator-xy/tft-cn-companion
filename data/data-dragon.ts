// 网站的阵容、纹章和野怪补充资料都是按 Set 18（18.2）整理的，所以固定读取对应的
// Data Dragon 版本。跟着 Riot 最新版本走的话，换赛季后英雄列表会变空，/api/tft 返回 502。
// 换赛季时，这里要和 data/tft.ts、阵容数据、各接口的 Set 18 筛选一起更新。
export const DATA_DRAGON_VERSION = "16.18.1";
