/* 静态数据文件：菜谱库（72 道）。纯数据，无逻辑，可用文本编辑器打开核对。
   字段：id / name 菜名 / ms 适用餐次(b 早餐, ld 午晚餐, any 通用) / course 栏位 /
   season 季节 / goals 营养目标 / avoid 忌口标签 / ing 食材与用量 / reason 推荐理由 /
   nutrition 营养映射引用（指向 data/nutrition-table.js 的食材键，不内置成品营养数值）。
   注：本文件不含任何营养数值，营养一律由成分表按食材映射计算；成分表缺项显示「暂无数据」。 */
window.APP_DATA=window.APP_DATA||{};
window.APP_DATA.RECIPES=[
 {
  "id": "s1",
  "name": "燕麦牛奶碗",
  "ms": "b",
  "course": "staple",
  "season": "冬",
  "goals": [
   "补蛋白"
  ],
  "avoid": [
   "乳制品"
  ],
  "ing": [
   {
    "n": "燕麦",
    "q": "60g"
   },
   {
    "n": "牛奶",
    "q": "200ml"
   },
   {
    "n": "香蕉",
    "q": "半根"
   }
  ],
  "reason": "谷类为主 + 奶类",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "燕麦",
    "牛奶",
    "香蕉"
   ]
  }
 },
 {
  "id": "s2",
  "name": "全麦蛋三明治",
  "ms": "b",
  "course": "staple",
  "season": "春",
  "goals": [
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "全麦面包",
    "q": "2片"
   },
   {
    "n": "鸡蛋",
    "q": "1个"
   },
   {
    "n": "生菜",
    "q": "50g"
   }
  ],
  "reason": "全谷物 + 每天 1 个鸡蛋",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "全麦面包",
    "鸡蛋",
    "生菜"
   ]
  }
 },
 {
  "id": "s3",
  "name": "南瓜小米粥",
  "ms": "b",
  "course": "staple",
  "season": "秋",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "南瓜",
    "q": "200g"
   },
   {
    "n": "小米",
    "q": "80g"
   }
  ],
  "reason": "谷薯搭配、低盐",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "南瓜",
    "小米"
   ]
  }
 },
 {
  "id": "s4",
  "name": "山药枸杞粥",
  "ms": "b",
  "course": "staple",
  "season": "春",
  "goals": [
   "低盐",
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "山药",
    "q": "150g"
   },
   {
    "n": "枸杞",
    "q": "10g"
   },
   {
    "n": "大米",
    "q": "80g"
   }
  ],
  "reason": "谷类为主、清淡",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "山药",
    "枸杞",
    "大米"
   ]
  }
 },
 {
  "id": "s5",
  "name": "杂豆糙米饭",
  "ms": "b",
  "course": "staple",
  "season": "冬",
  "goals": [
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "杂豆",
    "q": "30g"
   },
   {
    "n": "糙米",
    "q": "70g"
   }
  ],
  "reason": "全谷物和杂豆 50~150g",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "杂豆",
    "糙米"
   ]
  }
 },
 {
  "id": "s6",
  "name": "红薯玉米拼盘",
  "ms": "b",
  "course": "staple",
  "season": "秋",
  "goals": [
   "控脂",
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "红薯",
    "q": "120g"
   },
   {
    "n": "玉米",
    "q": "半根"
   }
  ],
  "reason": "薯类 50~100g",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "红薯",
    "玉米"
   ]
  }
 },
 {
  "id": "s7",
  "name": "莲子百合粥",
  "ms": "b",
  "course": "staple",
  "season": "春",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "莲子",
    "q": "35g"
   },
   {
    "n": "百合",
    "q": "20g"
   },
   {
    "n": "大米",
    "q": "70g"
   }
  ],
  "reason": "清淡、低盐",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "莲子",
    "百合",
    "大米"
   ]
  }
 },
 {
  "id": "s8",
  "name": "黑芝麻小米糊",
  "ms": "b",
  "course": "staple",
  "season": "冬",
  "goals": [
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "黑芝麻",
    "q": "25g"
   },
   {
    "n": "小米",
    "q": "70g"
   },
   {
    "n": "红枣",
    "q": "15g"
   }
  ],
  "reason": "坚果 + 全谷",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "黑芝麻",
    "小米",
    "红枣"
   ]
  }
 },
 {
  "id": "s9",
  "name": "豆浆配全麦包",
  "ms": "b",
  "course": "staple",
  "season": "春",
  "goals": [
   "补蛋白",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "豆浆",
    "q": "250ml"
   },
   {
    "n": "全麦面包",
    "q": "2片"
   }
  ],
  "reason": "大豆制品 + 全谷物",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "豆浆",
    "全麦面包"
   ]
  }
 },
 {
  "id": "s10",
  "name": "杂粮米饭",
  "ms": "ld",
  "course": "staple",
  "season": "冬",
  "goals": [
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "糙米",
    "q": "80g"
   },
   {
    "n": "杂豆",
    "q": "20g"
   }
  ],
  "reason": "谷类为主、粗细搭配",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "糙米",
    "杂豆"
   ]
  }
 },
 {
  "id": "s11",
  "name": "荞麦面",
  "ms": "ld",
  "course": "staple",
  "season": "冬",
  "goals": [
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "荞麦面",
    "q": "100g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "全谷物主食",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "荞麦面",
    "烹调油"
   ]
  }
 },
 {
  "id": "s12",
  "name": "米饭",
  "ms": "any",
  "course": "staple",
  "season": "春",
  "goals": [
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "大米",
    "q": "100g"
   }
  ],
  "reason": "谷类为主",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "大米"
   ]
  }
 },
 {
  "id": "s13",
  "name": "蒸红薯",
  "ms": "any",
  "course": "staple",
  "season": "秋",
  "goals": [
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "红薯",
    "q": "150g"
   }
  ],
  "reason": "薯类 50~100g",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "红薯"
   ]
  }
 },
 {
  "id": "s14",
  "name": "小米饭",
  "ms": "ld",
  "course": "staple",
  "season": "秋",
  "goals": [
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "小米",
    "q": "100g"
   },
   {
    "n": "大米",
    "q": "40g"
   }
  ],
  "reason": "粗细搭配",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "小米",
    "大米"
   ]
  }
 },
 {
  "id": "s15",
  "name": "玉米窝头",
  "ms": "ld",
  "course": "staple",
  "season": "春",
  "goals": [
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "玉米",
    "q": "100g"
   },
   {
    "n": "杂豆",
    "q": "20g"
   }
  ],
  "reason": "全谷物杂豆",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "玉米",
    "杂豆"
   ]
  }
 },
 {
  "id": "s16",
  "name": "山药南瓜饭",
  "ms": "any",
  "course": "staple",
  "season": "冬",
  "goals": [
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "山药",
    "q": "100g"
   },
   {
    "n": "南瓜",
    "q": "100g"
   },
   {
    "n": "大米",
    "q": "80g"
   }
  ],
  "reason": "谷薯搭配",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "山药",
    "南瓜",
    "大米"
   ]
  }
 },
 {
  "id": "s17",
  "name": "全麦馒头",
  "ms": "any",
  "course": "staple",
  "season": "春",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "全麦面包",
    "q": "2片"
   },
   {
    "n": "小米",
    "q": "30g"
   }
  ],
  "reason": "全谷物主食",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "全麦面包",
    "小米"
   ]
  }
 },
 {
  "id": "s18",
  "name": "荞麦米饭",
  "ms": "ld",
  "course": "staple",
  "season": "冬",
  "goals": [
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "荞麦面",
    "q": "60g"
   },
   {
    "n": "糙米",
    "q": "60g"
   }
  ],
  "reason": "全谷物、粗细搭配",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "荞麦面",
    "糙米"
   ]
  }
 },
 {
  "id": "p1",
  "name": "水煮蛋配番茄",
  "ms": "any",
  "course": "protein",
  "season": "夏",
  "goals": [
   "补蛋白",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "鸡蛋",
    "q": "1个"
   },
   {
    "n": "番茄",
    "q": "50g"
   }
  ],
  "reason": "每天 1 个鸡蛋、不弃蛋黄",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "鸡蛋",
    "番茄"
   ]
  }
 },
 {
  "id": "p2",
  "name": "蒸蛋羹",
  "ms": "any",
  "course": "protein",
  "season": "春",
  "goals": [
   "补蛋白",
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "鸡蛋",
    "q": "1个"
   },
   {
    "n": "牛奶",
    "q": "50ml"
   }
  ],
  "reason": "优质蛋白、清淡",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "鸡蛋",
    "牛奶"
   ]
  }
 },
 {
  "id": "p3",
  "name": "原味豆浆",
  "ms": "any",
  "course": "protein",
  "season": "春",
  "goals": [
   "补蛋白",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "豆浆",
    "q": "250ml"
   }
  ],
  "reason": "大豆制品",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "豆浆"
   ]
  }
 },
 {
  "id": "p4",
  "name": "酸奶坚果杯",
  "ms": "any",
  "course": "protein",
  "season": "夏",
  "goals": [
   "补蛋白"
  ],
  "avoid": [
   "乳制品",
   "坚果"
  ],
  "ing": [
   {
    "n": "酸奶",
    "q": "150g"
   },
   {
    "n": "核桃",
    "q": "10g"
   },
   {
    "n": "苹果",
    "q": "半个"
   }
  ],
  "reason": "奶类 + 适量坚果",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "酸奶",
    "核桃",
    "苹果"
   ]
  }
 },
 {
  "id": "p5",
  "name": "豆腐脑",
  "ms": "any",
  "course": "protein",
  "season": "冬",
  "goals": [
   "低盐",
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "豆腐",
    "q": "150g"
   },
   {
    "n": "紫菜",
    "q": "3g"
   }
  ],
  "reason": "大豆制品、低盐",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "豆腐",
    "紫菜"
   ]
  }
 },
 {
  "id": "p6",
  "name": "鸡胸肉沙拉",
  "ms": "any",
  "course": "protein",
  "season": "夏",
  "goals": [
   "补蛋白",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "鸡胸肉",
    "q": "80g"
   },
   {
    "n": "生菜",
    "q": "80g"
   },
   {
    "n": "番茄",
    "q": "80g"
   }
  ],
  "reason": "高蛋白低脂",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "鸡胸肉",
    "生菜",
    "番茄"
   ]
  }
 },
 {
  "id": "p7",
  "name": "番茄炒蛋",
  "ms": "ld",
  "course": "protein",
  "season": "夏",
  "goals": [
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "番茄",
    "q": "200g"
   },
   {
    "n": "鸡蛋",
    "q": "2个"
   },
   {
    "n": "盐",
    "q": "2g"
   }
  ],
  "reason": "优质蛋白 + 蔬果",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "番茄",
    "鸡蛋",
    "盐"
   ]
  }
 },
 {
  "id": "p8",
  "name": "西兰花鸡胸",
  "ms": "ld",
  "course": "protein",
  "season": "秋",
  "goals": [
   "补蛋白",
   "控脂",
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "西兰花",
    "q": "200g"
   },
   {
    "n": "鸡胸肉",
    "q": "150g"
   },
   {
    "n": "胡萝卜",
    "q": "50g"
   }
  ],
  "reason": "高蛋白低脂",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "西兰花",
    "鸡胸肉",
    "胡萝卜"
   ]
  }
 },
 {
  "id": "p9",
  "name": "香菇蒸鲫鱼",
  "ms": "ld",
  "course": "protein",
  "season": "秋",
  "goals": [
   "补蛋白",
   "控糖"
  ],
  "avoid": [
   "海鲜"
  ],
  "ing": [
   {
    "n": "香菇",
    "q": "80g"
   },
   {
    "n": "鲫鱼",
    "q": "1条"
   },
   {
    "n": "姜",
    "q": "8g"
   }
  ],
  "reason": "每周吃鱼 2 次",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "香菇",
    "鲫鱼",
    "姜"
   ]
  }
 },
 {
  "id": "p10",
  "name": "虾仁豆腐煲",
  "ms": "ld",
  "course": "protein",
  "season": "夏",
  "goals": [
   "补蛋白",
   "低盐"
  ],
  "avoid": [
   "海鲜"
  ],
  "ing": [
   {
    "n": "虾仁",
    "q": "100g"
   },
   {
    "n": "豆腐",
    "q": "150g"
   },
   {
    "n": "香菇",
    "q": "50g"
   }
  ],
  "reason": "水产品 + 大豆制品",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "虾仁",
    "豆腐",
    "香菇"
   ]
  }
 },
 {
  "id": "p11",
  "name": "芹菜炒瘦肉",
  "ms": "ld",
  "course": "protein",
  "season": "春",
  "goals": [
   "控脂",
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "芹菜",
    "q": "150g"
   },
   {
    "n": "瘦猪肉",
    "q": "100g"
   },
   {
    "n": "胡萝卜",
    "q": "40g"
   }
  ],
  "reason": "适量瘦肉、餐餐有蔬菜",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "芹菜",
    "瘦猪肉",
    "胡萝卜"
   ]
  }
 },
 {
  "id": "p12",
  "name": "冬瓜瘦肉汤",
  "ms": "ld",
  "course": "protein",
  "season": "夏",
  "goals": [
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "冬瓜",
    "q": "200g"
   },
   {
    "n": "瘦猪肉",
    "q": "80g"
   },
   {
    "n": "盐",
    "q": "1g"
   }
  ],
  "reason": "清淡少盐",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "冬瓜",
    "瘦猪肉",
    "盐"
   ]
  }
 },
 {
  "id": "p13",
  "name": "胡萝卜炖牛肉",
  "ms": "ld",
  "course": "protein",
  "season": "冬",
  "goals": [
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "胡萝卜",
    "q": "100g"
   },
   {
    "n": "瘦猪肉",
    "q": "120g"
   },
   {
    "n": "姜",
    "q": "5g"
   }
  ],
  "reason": "适量畜禽肉",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "胡萝卜",
    "瘦猪肉",
    "姜"
   ]
  }
 },
 {
  "id": "p14",
  "name": "清蒸鲈鱼",
  "ms": "ld",
  "course": "protein",
  "season": "秋",
  "goals": [
   "补蛋白",
   "低盐"
  ],
  "avoid": [
   "海鲜"
  ],
  "ing": [
   {
    "n": "鲈鱼",
    "q": "1条"
   },
   {
    "n": "姜",
    "q": "8g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "每周吃鱼 2 次",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "鲈鱼",
    "姜",
    "烹调油"
   ]
  }
 },
 {
  "id": "p15",
  "name": "豆腐干炒鸡丝",
  "ms": "ld",
  "course": "protein",
  "season": "春",
  "goals": [
   "补蛋白",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "豆腐干",
    "q": "80g"
   },
   {
    "n": "鸡胸肉",
    "q": "80g"
   },
   {
    "n": "芹菜",
    "q": "80g"
   }
  ],
  "reason": "豆制品 + 优质蛋白",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "豆腐干",
    "鸡胸肉",
    "芹菜"
   ]
  }
 },
 {
  "id": "p16",
  "name": "菠菜炒鸡蛋",
  "ms": "ld",
  "course": "protein",
  "season": "春",
  "goals": [
   "补蛋白",
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "菠菜",
    "q": "150g"
   },
   {
    "n": "鸡蛋",
    "q": "2个"
   },
   {
    "n": "盐",
    "q": "1g"
   }
  ],
  "reason": "优质蛋白 + 深色蔬菜",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "菠菜",
    "鸡蛋",
    "盐"
   ]
  }
 },
 {
  "id": "p17",
  "name": "豆腐炖鱼",
  "ms": "ld",
  "course": "protein",
  "season": "冬",
  "goals": [
   "补蛋白",
   "低盐"
  ],
  "avoid": [
   "海鲜"
  ],
  "ing": [
   {
    "n": "豆腐",
    "q": "120g"
   },
   {
    "n": "鲈鱼",
    "q": "1条"
   },
   {
    "n": "姜",
    "q": "5g"
   }
  ],
  "reason": "每周吃鱼 2 次",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "豆腐",
    "鲈鱼",
    "姜"
   ]
  }
 },
 {
  "id": "p18",
  "name": "鸡蛋炒虾仁",
  "ms": "ld",
  "course": "protein",
  "season": "夏",
  "goals": [
   "补蛋白"
  ],
  "avoid": [
   "海鲜"
  ],
  "ing": [
   {
    "n": "鸡蛋",
    "q": "2个"
   },
   {
    "n": "虾仁",
    "q": "100g"
   },
   {
    "n": "黄瓜",
    "q": "80g"
   }
  ],
  "reason": "优质蛋白",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "鸡蛋",
    "虾仁",
    "黄瓜"
   ]
  }
 },
 {
  "id": "v1",
  "name": "凉拌深色叶菜",
  "ms": "any",
  "course": "veg",
  "season": "春",
  "goals": [
   "低盐",
   "控脂",
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "深色叶菜",
    "q": "120g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "餐餐有蔬菜、深色占一半",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "深色叶菜",
    "烹调油"
   ]
  }
 },
 {
  "id": "v2",
  "name": "番茄生菜碟",
  "ms": "any",
  "course": "veg",
  "season": "夏",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "番茄",
    "q": "150g"
   },
   {
    "n": "生菜",
    "q": "50g"
   }
  ],
  "reason": "餐餐有蔬菜",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "番茄",
    "生菜"
   ]
  }
 },
 {
  "id": "v3",
  "name": "清炒菠菜",
  "ms": "any",
  "course": "veg",
  "season": "冬",
  "goals": [
   "低盐",
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "菠菜",
    "q": "180g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "深色蔬菜占 1/2",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "菠菜",
    "烹调油"
   ]
  }
 },
 {
  "id": "v4",
  "name": "胡萝卜丝",
  "ms": "any",
  "course": "veg",
  "season": "秋",
  "goals": [
   "控脂",
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "胡萝卜",
    "q": "120g"
   },
   {
    "n": "生菜",
    "q": "50g"
   }
  ],
  "reason": "食物多样",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "胡萝卜",
    "生菜"
   ]
  }
 },
 {
  "id": "v5",
  "name": "蒸南瓜块",
  "ms": "any",
  "course": "veg",
  "season": "秋",
  "goals": [
   "控脂",
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "南瓜",
    "q": "180g"
   },
   {
    "n": "百合",
    "q": "20g"
   }
  ],
  "reason": "低盐清淡",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "南瓜",
    "百合"
   ]
  }
 },
 {
  "id": "v6",
  "name": "清炒油麦菜",
  "ms": "ld",
  "course": "veg",
  "season": "春",
  "goals": [
   "低盐",
   "控脂",
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "油麦菜",
    "q": "200g"
   },
   {
    "n": "烹调油",
    "q": "8g"
   }
  ],
  "reason": "每天蔬菜不少于 300g",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "油麦菜",
    "烹调油"
   ]
  }
 },
 {
  "id": "v7",
  "name": "蒜蓉西兰花",
  "ms": "ld",
  "course": "veg",
  "season": "秋",
  "goals": [
   "控脂",
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "西兰花",
    "q": "180g"
   },
   {
    "n": "烹调油",
    "q": "6g"
   }
  ],
  "reason": "餐餐有蔬菜",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "西兰花",
    "烹调油"
   ]
  }
 },
 {
  "id": "v8",
  "name": "香菇油菜",
  "ms": "ld",
  "course": "veg",
  "season": "冬",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "香菇",
    "q": "80g"
   },
   {
    "n": "油麦菜",
    "q": "150g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "菌藻 + 深色蔬菜",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "香菇",
    "油麦菜",
    "烹调油"
   ]
  }
 },
 {
  "id": "v9",
  "name": "百合蒸南瓜",
  "ms": "ld",
  "course": "veg",
  "season": "秋",
  "goals": [
   "低盐",
   "控脂",
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "百合",
    "q": "30g"
   },
   {
    "n": "南瓜",
    "q": "200g"
   }
  ],
  "reason": "低盐、食物多样",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "百合",
    "南瓜"
   ]
  }
 },
 {
  "id": "v10",
  "name": "上汤菠菜",
  "ms": "ld",
  "course": "veg",
  "season": "春",
  "goals": [
   "低盐",
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "菠菜",
    "q": "200g"
   },
   {
    "n": "鸡蛋",
    "q": "1个"
   },
   {
    "n": "枸杞",
    "q": "5g"
   }
  ],
  "reason": "深色蔬菜",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "菠菜",
    "鸡蛋",
    "枸杞"
   ]
  }
 },
 {
  "id": "v11",
  "name": "清炒芹菜",
  "ms": "ld",
  "course": "veg",
  "season": "春",
  "goals": [
   "控脂",
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "芹菜",
    "q": "180g"
   },
   {
    "n": "烹调油",
    "q": "6g"
   }
  ],
  "reason": "餐餐有蔬菜",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "芹菜",
    "烹调油"
   ]
  }
 },
 {
  "id": "v12",
  "name": "冬瓜香菇",
  "ms": "ld",
  "course": "veg",
  "season": "夏",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "冬瓜",
    "q": "200g"
   },
   {
    "n": "香菇",
    "q": "50g"
   }
  ],
  "reason": "清淡少油",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "冬瓜",
    "香菇"
   ]
  }
 },
 {
  "id": "v13",
  "name": "白灼生菜",
  "ms": "ld",
  "course": "veg",
  "season": "夏",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "生菜",
    "q": "200g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "少油少盐",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "生菜",
    "烹调油"
   ]
  }
 },
 {
  "id": "v14",
  "name": "番茄炒西兰花",
  "ms": "ld",
  "course": "veg",
  "season": "夏",
  "goals": [
   "控糖",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "番茄",
    "q": "120g"
   },
   {
    "n": "西兰花",
    "q": "150g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "蔬菜多样",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "番茄",
    "西兰花",
    "烹调油"
   ]
  }
 },
 {
  "id": "v15",
  "name": "山药炒胡萝卜",
  "ms": "ld",
  "course": "veg",
  "season": "冬",
  "goals": [
   "控脂",
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "山药",
    "q": "150g"
   },
   {
    "n": "胡萝卜",
    "q": "60g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "谷薯 + 蔬菜",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "山药",
    "胡萝卜",
    "烹调油"
   ]
  }
 },
 {
  "id": "v16",
  "name": "凉拌黄瓜",
  "ms": "ld",
  "course": "veg",
  "season": "夏",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "黄瓜",
    "q": "150g"
   },
   {
    "n": "紫菜",
    "q": "5g"
   },
   {
    "n": "盐",
    "q": "1g"
   }
  ],
  "reason": "清淡",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "黄瓜",
    "紫菜",
    "盐"
   ]
  }
 },
 {
  "id": "v17",
  "name": "蒜蓉菠菜",
  "ms": "ld",
  "course": "veg",
  "season": "春",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "菠菜",
    "q": "200g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "深色蔬菜占 1/2",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "菠菜",
    "烹调油"
   ]
  }
 },
 {
  "id": "v18",
  "name": "清炒西芹百合",
  "ms": "ld",
  "course": "veg",
  "season": "秋",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "芹菜",
    "q": "150g"
   },
   {
    "n": "百合",
    "q": "30g"
   },
   {
    "n": "烹调油",
    "q": "5g"
   }
  ],
  "reason": "清淡少盐",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "芹菜",
    "百合",
    "烹调油"
   ]
  }
 },
 {
  "id": "o1",
  "name": "红枣莲子羹",
  "ms": "b",
  "course": "soup",
  "season": "冬",
  "goals": [
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "红枣",
    "q": "30g"
   },
   {
    "n": "莲子",
    "q": "40g"
   },
   {
    "n": "百合",
    "q": "20g"
   }
  ],
  "reason": "清淡温润",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "红枣",
    "莲子",
    "百合"
   ]
  }
 },
 {
  "id": "o2",
  "name": "苹果燕麦糊",
  "ms": "b",
  "course": "soup",
  "season": "春",
  "goals": [
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "苹果",
    "q": "1个"
   },
   {
    "n": "燕麦",
    "q": "30g"
   }
  ],
  "reason": "天天吃水果",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "苹果",
    "燕麦"
   ]
  }
 },
 {
  "id": "o3",
  "name": "紫菜蛋花汤",
  "ms": "any",
  "course": "soup",
  "season": "冬",
  "goals": [
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "紫菜",
    "q": "5g"
   },
   {
    "n": "鸡蛋",
    "q": "1个"
   },
   {
    "n": "盐",
    "q": "1g"
   }
  ],
  "reason": "少盐清淡",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "紫菜",
    "鸡蛋",
    "盐"
   ]
  }
 },
 {
  "id": "o4",
  "name": "苹果坚果小碟",
  "ms": "any",
  "course": "soup",
  "season": "秋",
  "goals": [
   "控糖"
  ],
  "avoid": [
   "坚果"
  ],
  "ing": [
   {
    "n": "苹果",
    "q": "1个"
   },
   {
    "n": "花生",
    "q": "10g"
   }
  ],
  "reason": "水果 200~350g、适量坚果",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "苹果",
    "花生"
   ]
  }
 },
 {
  "id": "o5",
  "name": "时令水果拼盘",
  "ms": "any",
  "course": "soup",
  "season": "夏",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "苹果",
    "q": "半个"
   },
   {
    "n": "香蕉",
    "q": "半根"
   },
   {
    "n": "酸奶",
    "q": "100g"
   }
  ],
  "reason": "天天吃水果",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "苹果",
    "香蕉",
    "酸奶"
   ]
  }
 },
 {
  "id": "o6",
  "name": "银耳莲子汤",
  "ms": "any",
  "course": "soup",
  "season": "秋",
  "goals": [
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "银耳",
    "q": "20g"
   },
   {
    "n": "莲子",
    "q": "30g"
   },
   {
    "n": "红枣",
    "q": "10g"
   }
  ],
  "reason": "清淡少糖",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "银耳",
    "莲子",
    "红枣"
   ]
  }
 },
 {
  "id": "o7",
  "name": "番茄豆腐汤",
  "ms": "any",
  "course": "soup",
  "season": "春",
  "goals": [
   "低盐",
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "番茄",
    "q": "150g"
   },
   {
    "n": "豆腐",
    "q": "100g"
   },
   {
    "n": "盐",
    "q": "1g"
   }
  ],
  "reason": "少盐 + 大豆制品",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "番茄",
    "豆腐",
    "盐"
   ]
  }
 },
 {
  "id": "o8",
  "name": "枸杞豆浆",
  "ms": "any",
  "course": "soup",
  "season": "冬",
  "goals": [
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "豆浆",
    "q": "200ml"
   },
   {
    "n": "枸杞",
    "q": "8g"
   }
  ],
  "reason": "大豆制品",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "豆浆",
    "枸杞"
   ]
  }
 },
 {
  "id": "o9",
  "name": "冬瓜紫菜汤",
  "ms": "ld",
  "course": "soup",
  "season": "夏",
  "goals": [
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "冬瓜",
    "q": "200g"
   },
   {
    "n": "紫菜",
    "q": "5g"
   },
   {
    "n": "盐",
    "q": "1g"
   }
  ],
  "reason": "清淡少盐",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "冬瓜",
    "紫菜",
    "盐"
   ]
  }
 },
 {
  "id": "o10",
  "name": "菠菜豆腐汤",
  "ms": "ld",
  "course": "soup",
  "season": "春",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "菠菜",
    "q": "150g"
   },
   {
    "n": "豆腐",
    "q": "150g"
   },
   {
    "n": "姜",
    "q": "5g"
   }
  ],
  "reason": "大豆制品、低盐",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "菠菜",
    "豆腐",
    "姜"
   ]
  }
 },
 {
  "id": "o11",
  "name": "山药瘦肉汤",
  "ms": "ld",
  "course": "soup",
  "season": "冬",
  "goals": [
   "补蛋白"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "山药",
    "q": "150g"
   },
   {
    "n": "瘦猪肉",
    "q": "60g"
   },
   {
    "n": "姜",
    "q": "5g"
   }
  ],
  "reason": "适量瘦肉",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "山药",
    "瘦猪肉",
    "姜"
   ]
  }
 },
 {
  "id": "o12",
  "name": "玉米胡萝卜汤",
  "ms": "ld",
  "course": "soup",
  "season": "秋",
  "goals": [
   "控脂",
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "玉米",
    "q": "半根"
   },
   {
    "n": "胡萝卜",
    "q": "80g"
   },
   {
    "n": "香菇",
    "q": "50g"
   }
  ],
  "reason": "食物多样",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "玉米",
    "胡萝卜",
    "香菇"
   ]
  }
 },
 {
  "id": "o13",
  "name": "菌菇豆腐汤",
  "ms": "ld",
  "course": "soup",
  "season": "冬",
  "goals": [
   "低盐",
   "控脂"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "香菇",
    "q": "80g"
   },
   {
    "n": "豆腐",
    "q": "100g"
   },
   {
    "n": "紫菜",
    "q": "3g"
   }
  ],
  "reason": "少盐清淡",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "香菇",
    "豆腐",
    "紫菜"
   ]
  }
 },
 {
  "id": "o14",
  "name": "青菜豆腐汤",
  "ms": "ld",
  "course": "soup",
  "season": "春",
  "goals": [
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "油麦菜",
    "q": "150g"
   },
   {
    "n": "豆腐",
    "q": "100g"
   },
   {
    "n": "盐",
    "q": "1g"
   }
  ],
  "reason": "餐餐有蔬菜",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "油麦菜",
    "豆腐",
    "盐"
   ]
  }
 },
 {
  "id": "o15",
  "name": "百合雪梨盅",
  "ms": "ld",
  "course": "soup",
  "season": "秋",
  "goals": [
   "控糖",
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "百合",
    "q": "20g"
   },
   {
    "n": "雪梨",
    "q": "1个"
   }
  ],
  "reason": "水果 200~350g",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "百合",
    "雪梨"
   ]
  }
 },
 {
  "id": "o16",
  "name": "红枣银耳羹",
  "ms": "ld",
  "course": "soup",
  "season": "冬",
  "goals": [
   "控糖"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "红枣",
    "q": "20g"
   },
   {
    "n": "银耳",
    "q": "20g"
   },
   {
    "n": "莲子",
    "q": "20g"
   }
  ],
  "reason": "清淡少糖",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "红枣",
    "银耳",
    "莲子"
   ]
  }
 },
 {
  "id": "o17",
  "name": "番茄紫菜汤",
  "ms": "ld",
  "course": "soup",
  "season": "夏",
  "goals": [
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "番茄",
    "q": "150g"
   },
   {
    "n": "紫菜",
    "q": "5g"
   },
   {
    "n": "盐",
    "q": "1g"
   }
  ],
  "reason": "少盐清淡",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "番茄",
    "紫菜",
    "盐"
   ]
  }
 },
 {
  "id": "o18",
  "name": "雪梨银耳羹",
  "ms": "any",
  "course": "soup",
  "season": "秋",
  "goals": [
   "控糖",
   "低盐"
  ],
  "avoid": [],
  "ing": [
   {
    "n": "雪梨",
    "q": "1个"
   },
   {
    "n": "银耳",
    "q": "20g"
   },
   {
    "n": "红枣",
    "q": "10g"
   }
  ],
  "reason": "清淡少糖",
  "nutrition": {
   "table": "nutrition-table",
   "ingredients": [
    "雪梨",
    "银耳",
    "红枣"
   ]
  }
 }
];
