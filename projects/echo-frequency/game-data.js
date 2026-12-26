/**
 * 《回声频段 // ECHO: FREQUENCY》游戏 UI 核心数据
 * 16:9 都市潮流二次元动作 RPG 交互原型数据配置
 */
window.ECHO_GAME_DATA = {
  meta: {
    code: "ECHO://09",
    titleCn: "回声频段",
    titleEn: "ECHO: FREQUENCY",
    version: "BUILD 0.9.4 · URBAN ARPG UI",
    proxyName: "ROWAN_09",
    proxyLevel: 54,
    battery: 186,
    batteryMax: 240,
    credits: "1,284,600",
    polychrome: "4,820"
  },

  inputHints: {
    pc: {
      label: "PC 键鼠",
      attack: "LMB",
      dodge: "SPACE",
      special: "E",
      ult: "Q",
      swapPrev: "1",
      swapNext: "2",
      swapThird: "3",
      confirm: "ENTER",
      back: "ESC",
      tabLeft: "Q",
      tabRight: "E"
    },
    xbox: {
      label: "Xbox 手柄",
      attack: "X",
      dodge: "A",
      special: "Y",
      ult: "RT",
      swapPrev: "LB",
      swapNext: "RB",
      swapThird: "LT",
      confirm: "A",
      back: "B",
      tabLeft: "LB",
      tabRight: "RB"
    },
    ps: {
      label: "PS5 手柄",
      attack: "□",
      dodge: "×",
      special: "△",
      ult: "R2",
      swapPrev: "L1",
      swapNext: "R1",
      swapThird: "L2",
      confirm: "×",
      back: "○",
      tabLeft: "L1",
      tabRight: "R1"
    }
  },

  agents: [
    {
      id: "kira",
      code: "AG-01",
      name: "KIRA",
      nameCn: "绮罗 · 零号滑板刀客",
      faction: "第九声波小队 // FREQ-09",
      rarity: "S",
      element: "电感 VOLT",
      elementColor: "#D9FF00",
      role: "强攻 ATTACK",
      level: 60,
      maxLevel: 60,
      portrait: "assets/agent-kira.jpg",
      quote: "“节拍一旦乱掉，就用一刀切回正轨。”",
      hp: 11420,
      maxHp: 11420,
      energy: 86,
      atk: 2680,
      def: 840,
      critRate: 64.5,
      critDmg: 158.0,
      impact: 108,
      anomaly: 215,
      radar: [94, 88, 72, 66, 92, 58], // 爆发 / 机动 / 失衡 / 生存 / 暴击 / 异常
      skills: [
        { key: "attack", name: "瞬切 · 过载三连", tag: "普通攻击", mult: "418% 电感伤害", desc: "高速滑步挥砍三段，第三段命中后恢复 14 点声波能量。" },
        { key: "dodge", name: "零帧滑轨冲刺", tag: "极限闪避", mult: "触发 1.2s 时停", desc: "极限闪避成功时触发「频率滞缓」，下一次斩击必暴击。" },
        { key: "special", name: "高频电弧斩", tag: "强化特殊技 · 45 EN", mult: "892% 电感伤害", desc: "消耗 45 能量释放横向斜切电弧，对失衡目标伤害提升 35%。" },
        { key: "ult", name: "终幕 · 超频断章", tag: "终结技 · 3000 dB", mult: "2460% 范围电感", desc: "撕裂街区频谱，以 7 段极速斜切斩击终结目标并重置全队闪避冷却。" }
      ],
      equippedDiscs: {
        1: "disc-01",
        2: "disc-02",
        3: "disc-03",
        4: "disc-04",
        5: "disc-05",
        6: "disc-06"
      }
    },
    {
      id: "vex",
      code: "AG-02",
      name: "VEX",
      nameCn: "维克斯 · 涂鸦重炮手",
      faction: "旧港改装工坊 // RUST BEAT",
      rarity: "S",
      element: "炽燃 BLAZE",
      elementColor: "#FF2A4B",
      role: "击破 STUN",
      level: 58,
      maxLevel: 60,
      portrait: "assets/agent-vex.jpg",
      quote: "“噪音开到最大，装甲什么的不过是纸壳。”",
      hp: 13860,
      maxHp: 13860,
      energy: 64,
      atk: 2140,
      def: 1120,
      critRate: 48.2,
      critDmg: 126.0,
      impact: 184,
      anomaly: 190,
      radar: [74, 62, 98, 86, 65, 78],
      skills: [
        { key: "attack", name: "重锤震地", tag: "普通攻击", mult: "360% 物理/炽燃", desc: "抡动声波重锤砸击地面，积累巨额失衡值（Daze）。" },
        { key: "dodge", name: "喷射反冲步", tag: "极限闪避", mult: "霸体护盾 +12%", desc: "借炮口反冲后撤并留下涂鸦焰痕，灼烧经过敌人。" },
        { key: "special", name: "低音炮轰鸣", tag: "强化特殊技 · 50 EN", mult: "740% + 巨额失衡", desc: "蓄力发射超低频震荡波，直接打穿精英怪 45% 失衡槽。" },
        { key: "ult", name: "爆裂街区涂鸦", tag: "终结技 · 3000 dB", mult: "2180% 炽燃爆发", desc: "高空重锤砸落引爆喷漆震荡场，强制触发全队连携技窗口。" }
      ],
      equippedDiscs: {
        1: "disc-07",
        2: "disc-08",
        3: "disc-03",
        4: "disc-09",
        5: "disc-05",
        6: "disc-10"
      }
    },
    {
      id: "sora",
      code: "AG-03",
      name: "SORA",
      nameCn: "苍空 · 磁带黑客",
      faction: "第九声波小队 // FREQ-09",
      rarity: "A",
      element: "零度 FROST",
      elementColor: "#00E5FF",
      role: "支援 SUPPORT",
      level: 55,
      maxLevel: 60,
      portrait: "assets/agent-sora.jpg",
      quote: "“全频段已接管，请按我的节拍输出。”",
      hp: 10240,
      maxHp: 10240,
      energy: 95,
      atk: 1920,
      def: 910,
      critRate: 42.0,
      critDmg: 112.0,
      impact: 96,
      anomaly: 296,
      radar: [64, 80, 68, 76, 60, 96],
      skills: [
        { key: "attack", name: "磁带脉冲弹", tag: "普通攻击", mult: "280% 零度伤害", desc: "操控悬浮磁带无人机发射冰频脉冲，标记敌人弱点。" },
        { key: "dodge", name: "信号相位折跃", tag: "极限闪避", mult: "全队充能 +10", desc: "化为残影相位闪避，并同步回复后台队友能量。" },
        { key: "special", name: "零度频域展开", tag: "强化特殊技 · 40 EN", mult: "全队攻击 +26%", desc: "展开 15 秒声波结界，提升全队攻击力并降低目标抗性。" },
        { key: "ult", name: "倒带 · 绝对静默", tag: "终结技 · 3000 dB", mult: "1840% 冻结控制", desc: "强行倒带敌方时间轴并冻结 4 秒，同时大幅提升全队暴伤。" }
      ],
      equippedDiscs: {
        1: "disc-11",
        2: "disc-12",
        3: "disc-03",
        4: "disc-04",
        5: "disc-10",
        6: "disc-06"
      }
    }
  ],

  discSets: {
    "VOLT_PUNK": {
      name: "电光朋克",
      color: "#D9FF00",
      twoPc: "电感伤害 +12%",
      fourPc: "触发极限闪避或连携技后，攻击力提升 28%，持续 12 秒。"
    },
    "NEON_SHOCK": {
      name: "霓虹震荡",
      color: "#FF2A4B",
      twoPc: "冲击力与失衡倍率 +10%",
      fourPc: "强化特殊技命中敌人时，额外造成 20% 失衡值并回复 8 点能量。"
    },
    "ZERO_TAPE": {
      name: "零度磁带",
      color: "#00E5FF",
      twoPc: "能量自动回复 +20%",
      fourPc: "释放强化特殊技后，全队暴击伤害提升 24%，持续 15 秒。"
    }
  },

  discs: [
    { id: "disc-01", slot: 1, rarity: "S", set: "VOLT_PUNK", name: "电光朋克 [I] · 过载母带", level: 15, mainStat: "HP", mainVal: 2200, bonusAtk: 185, bonusCrit: 7.2, bonusCritDmg: 14.4, subs: ["暴击率 +7.2%", "暴击伤害 +14.4%", "攻击力 +9%"] },
    { id: "disc-02", slot: 2, rarity: "S", set: "VOLT_PUNK", name: "电光朋克 [II] · 高压针头", level: 15, mainStat: "ATK", mainVal: 316, bonusAtk: 316, bonusCrit: 4.8, bonusCritDmg: 19.2, subs: ["暴击伤害 +19.2%", "暴击率 +4.8%", "穿透值 +18"] },
    { id: "disc-03", slot: 3, rarity: "S", set: "VOLT_PUNK", name: "电光朋克 [III] · 街头防震壳", level: 15, mainStat: "DEF", mainVal: 184, bonusAtk: 120, bonusCrit: 9.6, bonusCritDmg: 9.6, subs: ["暴击率 +9.6%", "暴击伤害 +9.6%", "攻击力 +6%"] },
    { id: "disc-04", slot: 4, rarity: "S", set: "VOLT_PUNK", name: "电光朋克 [IV] · 锐频核心", level: 15, mainStat: "CRIT RATE", mainVal: "24%", bonusAtk: 95, bonusCrit: 24.0, bonusCritDmg: 14.4, subs: ["暴击伤害 +14.4%", "攻击力 +6%", "异常精通 +18"] },
    { id: "disc-05", slot: 5, rarity: "S", set: "ZERO_TAPE", name: "零度磁带 [V] · 银色噪点", level: 15, mainStat: "ELEM DMG", mainVal: "30%", bonusAtk: 145, bonusCrit: 7.2, bonusCritDmg: 9.6, subs: ["暴击率 +7.2%", "攻击力 +9%", "暴击伤害 +9.6%"] },
    { id: "disc-06", slot: 6, rarity: "S", set: "ZERO_TAPE", name: "零度磁带 [VI] · 倒带节拍器", level: 15, mainStat: "ATK%", mainVal: "30%", bonusAtk: 260, bonusCrit: 4.8, bonusCritDmg: 14.4, subs: ["暴击伤害 +14.4%", "暴击率 +4.8%", "生命值 +6%"] },
    { id: "disc-07", slot: 1, rarity: "S", set: "NEON_SHOCK", name: "霓虹震荡 [I] · 重低音振膜", level: 15, mainStat: "HP", mainVal: 2200, bonusAtk: 140, bonusCrit: 9.6, bonusCritDmg: 19.2, subs: ["暴击伤害 +19.2%", "暴击率 +9.6%", "冲击力 +6%"] },
    { id: "disc-08", slot: 2, rarity: "A", set: "NEON_SHOCK", name: "霓虹震荡 [II] · 烈焰唱臂", level: 12, mainStat: "ATK", mainVal: 248, bonusAtk: 248, bonusCrit: 6.4, bonusCritDmg: 11.2, subs: ["暴击率 +6.4%", "暴击伤害 +11.2%", "防御力 +6%"] },
    { id: "disc-09", slot: 4, rarity: "S", set: "NEON_SHOCK", name: "霓虹震荡 [IV] · 爆裂节拍", level: 15, mainStat: "CRIT DMG", mainVal: "48%", bonusAtk: 165, bonusCrit: 7.2, bonusCritDmg: 48.0, subs: ["暴击率 +7.2%", "攻击力 +9%", "穿透值 +9"] },
    { id: "disc-10", slot: 6, rarity: "A", set: "NEON_SHOCK", name: "霓虹震荡 [VI] · 狂躁功放", level: 12, mainStat: "IMPACT", mainVal: "18%", bonusAtk: 110, bonusCrit: 4.8, bonusCritDmg: 9.6, subs: ["暴击伤害 +9.6%", "暴击率 +4.8%", "异常精通 +18"] },
    { id: "disc-11", slot: 1, rarity: "A", set: "ZERO_TAPE", name: "零度磁带 [I] · 冷光录音带", level: 12, mainStat: "HP", mainVal: 1760, bonusAtk: 90, bonusCrit: 3.2, bonusCritDmg: 9.6, subs: ["异常精通 +27", "暴击伤害 +9.6%", "暴击率 +3.2%"] },
    { id: "disc-12", slot: 2, rarity: "B", set: "VOLT_PUNK", name: "电光朋克 [II] · 试作样带", level: 9, mainStat: "ATK", mainVal: 164, bonusAtk: 164, bonusCrit: 2.4, bonusCritDmg: 4.8, subs: ["暴击率 +2.4%", "暴击伤害 +4.8%"] },
    { id: "disc-13", slot: 4, rarity: "S", set: "VOLT_PUNK", name: "电光朋克 [IV] · 极限暴伤母盘", level: 15, mainStat: "CRIT DMG", mainVal: "48%", bonusAtk: 210, bonusCrit: 9.6, bonusCritDmg: 48.0, subs: ["暴击率 +9.6%", "攻击力 +12%", "穿透值 +18"] },
    { id: "disc-14", slot: 5, rarity: "S", set: "NEON_SHOCK", name: "霓虹震荡 [V] · 过载赤红盘", level: 15, mainStat: "PEN RATIO", mainVal: "24%", bonusAtk: 230, bonusCrit: 9.6, bonusCritDmg: 14.4, subs: ["暴击率 +9.6%", "暴击伤害 +14.4%", "攻击力 +9%"] }
  ],

  missions: [
    {
      id: "m-01",
      code: "REQ-091",
      district: "高架霓虹回廊 // SECTOR 04",
      title: "失真高架桥 · 异常脉冲清扫",
      risk: "EXTREME 极危",
      riskColor: "#FF2A4B",
      recLevel: 55,
      recElements: ["电感 VOLT", "炽燃 BLAZE"],
      x: 28,
      y: 38,
      boss: "失谐机甲 · CR-09「回声吞噬者」",
      summary: "凌晨 02:40，四号高架立交出现高强度声波空洞扩张。目标机甲已劫持街区广播塔，需在频段彻底坍塌前击破其核心护盾。",
      rewards: [
        { name: "限定黑胶母盘 [S]", rarity: "S", qty: "×2" },
        { name: "高频校准芯片", rarity: "A", qty: "×12" },
        { name: "霓虹币", rarity: "B", qty: "45,000" }
      ]
    },
    {
      id: "m-02",
      code: "REQ-094",
      district: "复古录像街 // SIXTH TAPE ST.",
      title: "午夜录像带失窃追踪",
      risk: "HIGH 高危",
      riskColor: "#D9FF00",
      recLevel: 48,
      recElements: ["零度 FROST", "电感 VOLT"],
      x: 56,
      y: 52,
      boss: "暗频窃贼团 · 霓虹暴走族",
      summary: "六分街的地下音像馆遭到非法频率改装帮派洗劫，夺回加密磁带并清除沿街残余干扰节点。",
      rewards: [
        { name: "电光朋克原盘 [S]", rarity: "S", qty: "×1" },
        { name: "特工经验磁带", rarity: "A", qty: "×18" },
        { name: "霓虹币", rarity: "B", qty: "32,000" }
      ]
    },
    {
      id: "m-03",
      code: "REQ-097",
      district: "废弃货运港 // DOCK 07",
      title: "旧港集装箱群 · 共振核心拆解",
      risk: "HIGH 高危",
      riskColor: "#00E5FF",
      recLevel: 52,
      recElements: ["炽燃 BLAZE", "零度 FROST"],
      x: 74,
      y: 28,
      boss: "重装破拆单元 · RUST-X",
      summary: "七号码头监测到未知低频震动，重型改装机械正在集装箱迷宫深处构筑共振阵列，需优先击破失衡槽。",
      rewards: [
        { name: "霓虹震荡原盘 [S]", rarity: "S", qty: "×2" },
        { name: "声波调音模块", rarity: "A", qty: "×10" },
        { name: "霓虹币", rarity: "B", qty: "38,000" }
      ]
    },
    {
      id: "m-04",
      code: "REQ-102",
      district: "地下地铁枢纽 // LINE 09",
      title: "末班车频段突围战",
      risk: "URGENT 紧急",
      riskColor: "#A855F7",
      recLevel: 60,
      recElements: ["电感 VOLT", "炽燃 BLAZE", "零度 FROST"],
      x: 42,
      y: 72,
      boss: "深层空洞领主 · PHANTOM BASS",
      summary: "九号线末班列车误入高危声波空洞，全小队紧急空降月台，在 180 秒倒计时结束前完成护送与首领讨伐。",
      rewards: [
        { name: "双词条自选母盘 [S]", rarity: "S", qty: "×1" },
        { name: "加密频段核心", rarity: "S", qty: "×3" },
        { name: "菲林胶卷", rarity: "A", qty: "×160" }
      ]
    }
  ],

  tokens: [
    { name: "brand.volt", hex: "#D9FF00", role: "主视觉焦点 / 选中态 / 高评级" },
    { name: "semantic.crimson", hex: "#FF2A4B", role: "终结技爆发 / 受击警报 / 炽燃" },
    { name: "semantic.cyan", hex: "#00E5FF", role: "能量槽 / 频段扫描 / 零度" },
    { name: "surface.void", hex: "#090A0F", role: "深暗全局基底 / 遮罩层" },
    { name: "surface.carbon", hex: "#14161F", role: "标准斜切信息面板底色" },
    { name: "surface.paper", hex: "#F5F7FA", role: "高反差漫画贴纸 / 标题反白" },
    { name: "rarity.S", hex: "#FF9F1C", role: "S 级限定驱动盘与角色金橙" },
    { name: "rarity.A", hex: "#B16CEA", role: "A 级品质紫与异常积蓄" }
  ]
};
