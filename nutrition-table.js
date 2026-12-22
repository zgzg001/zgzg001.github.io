/* 静态数据文件：食材-营养映射表（含来源与版本标注）。纯数据，无逻辑。
   数值为 null 是刻意留白：按 V5 指令「不得编造数值；表中无对应项时显示暂无数据」。
   填入可核对数值后，营养卡片会自动按食材用量累加，无需改动应用代码。 */
window.APP_DATA=window.APP_DATA||{};
window.APP_DATA.NUTRITION_TABLE={
 "meta": {
  "name": "食材-营养映射表",
  "version": "[需核实:使用者按采用的成分表版本填写并标注]",
  "basis": "《中国食物成分表》等可核对的公开食物成分数据（具体版本、分册与页码由使用者填写）",
  "unit": "每 100g 可食部；kcal / 蛋白质 g / 脂肪 g / 碳水化合物 g",
  "status": "结构已交付，数值字段为 null。使用者须逐项填入可核对数值；未填时营养卡片显示「暂无数据」，不得用估值补齐、不得编造。",
  "saltNote": "食盐不取自本表：按菜谱用盐量估算，卡片标注「估算值」。",
  "catNote": "cat 为宝塔食物类别，用于采购清单分组与优先级排序。",
  "sourceUrl": "[需核实:使用者填写所用成分表的可核对出处]"
 },
 "foods": {
  "全麦面包": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "冬瓜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "南瓜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "大米": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "姜": {
   "cat": "调味",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "小米": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "山药": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "杂豆": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "枸杞": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "核桃": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "油麦菜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "深色叶菜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "烹调油": {
   "cat": "调味",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "燕麦": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "牛奶": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "玉米": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "生菜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "番茄": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "瘦猪肉": {
   "cat": "肉蛋水产",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "百合": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "盐": {
   "cat": "调味",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "糙米": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "紫菜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "红枣": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "红薯": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "胡萝卜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "花生": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "芹菜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "苹果": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "荞麦面": {
   "cat": "谷薯",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "莲子": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "菠菜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "虾仁": {
   "cat": "肉蛋水产",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "西兰花": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "豆浆": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "豆腐": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "豆腐干": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "酸奶": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "银耳": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "雪梨": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "香菇": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "香蕉": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "鲈鱼": {
   "cat": "肉蛋水产",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "鲫鱼": {
   "cat": "肉蛋水产",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "鸡胸肉": {
   "cat": "肉蛋水产",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "鸡蛋": {
   "cat": "肉蛋水产",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "黄瓜": {
   "cat": "蔬果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  },
  "黑芝麻": {
   "cat": "奶豆坚果",
   "kcal": null,
   "protein": null,
   "fat": null,
   "carb": null
  }
 }
};
