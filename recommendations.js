// recommendations.js - 个性化推荐数据库（模拟）
const RECOMMENDATIONS = [
  // === 备孕模式 (7项) ===
  {
    id: 'prepare-1',
    title: '备孕健康档案总览',
    description: '夫妻双方体检、生活方式与风险一屏掌握',
    image: './images/备孕1.jpg',
    category: '备孕',
    content: `
      <h2>从今天开始建一份「备孕健康档案」</h2>
      <p>系统会引导你记录以下关键信息，帮你和医生都更好评估备孕状态：</p>
      <ul class="list-disc pl-5 mt-2 space-y-1 text-sm">
        <li>双方既往疾病史、手术史、家族遗传病史</li>
        <li>基础体检结果：血压、血糖、血脂、肝肾功能等</li>
        <li>生活方式：作息、运动频率、吸烟饮酒情况</li>
      </ul>
      <div class="mt-3 p-3 bg-blue-50 rounded text-sm">
        <p><strong>小提示：</strong>带着这份档案去医院，医生问到的大部分问题你都可以一目了然地回答。</p>
      </div>
    `,
    link: '#'
  },
  {
    id: 'prepare-2',
    title: '黄金排卵期贴心提醒',
    description: '根据月经周期智能预测易孕期',
    image: './images/备孕2.jpg',
    category: '备孕',
    content: `
      <h2>简单三步，找到你的黄金受孕窗口</h2>
      <ol class="list-decimal pl-5 mt-2 space-y-1 text-sm">
        <li>填写最近 6 个月的月经开始日期</li>
        <li>系统自动计算平均周期与排卵大致日期</li>
        <li>生成未来 3 个月「易孕期日历」并支持提醒</li>
      </ol>
      <div class="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <div class="bg-green-50 p-3 rounded">
          <h3 class="font-semibold mb-1">✅ 建议</h3>
          <p>将同房安排在排卵日的前 2 天~排卵日当天，保持轻松心态。</p>
        </div>
        <div class="bg-amber-50 p-3 rounded">
          <h3 class="font-semibold mb-1">⚠️ 温馨提醒</h3>
          <p>排卵测试纸、基础体温都只能辅助判断，有疑问时优先咨询医生。</p>
        </div>
      </div>
    `,
    link: '#'
  },
  {
    id: 'prepare-3',
    title: '孕前体检路线图',
    description: '按优先级排列的孕前检查项目说明',
    image: './images/备孕3.jpg',
    category: '备孕',
    content: `
      <h2>孕前体检做什么、先做哪一个？</h2>
      <p class="mt-1 text-sm">我们按照「必须做 → 强烈建议 → 可根据情况选择」帮你排序。</p>
      <div class="mt-3 overflow-x-auto">
        <table class="min-w-full border text-xs md:text-sm">
          <thead class="bg-gray-50">
            <tr>
              <th class="border p-2">优先级</th>
              <th class="border p-2">检查项目</th>
              <th class="border p-2">主要意义</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border p-2">必须</td>
              <td class="border p-2">血常规、血型、肝肾功能、甲功</td>
              <td class="border p-2">排查基础内科问题</td>
            </tr>
            <tr>
              <td class="border p-2">必须</td>
              <td class="border p-2">乙肝两对半、梅毒、艾滋病、TORCH</td>
              <td class="border p-2">排查传染病与感染风险</td>
            </tr>
            <tr>
              <td class="border p-2">建议</td>
              <td class="border p-2">地中海贫血、遗传相关项目</td>
              <td class="border p-2">评估遗传性疾病风险</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    link: '#'
  },
  {
    id: 'prepare-4',
    title: '准爸爸体质优化计划',
    description: '睡眠、运动与营养三管齐下提升精子质量',
    image: './images/备孕4.jpg',
    category: '备孕',
    content: `
      <h2>准爸爸的备孕清单</h2>
      <div class="space-y-2 mt-2 text-sm">
        <div class="flex items-start">
          <span class="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs">1</span>
          <p>戒烟戒酒至少 3 个月，减少高温环境（桑拿、长时间热水浴）。</p>
        </div>
        <div class="flex items-start">
          <span class="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs">2</span>
          <p>每周 3 次中等强度运动：快走、慢跑或力量训练 30 分钟。</p>
        </div>
        <div class="flex items-start">
          <span class="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs">3</span>
          <p>饮食中增加富含锌、硒的食物，如坚果、贝类、全谷物。</p>
        </div>
      </div>
      <p class="mt-3 text-xs text-gray-500">如有不育史或担心精液质量，请尽早到生殖医学科评估。</p>
    `,
    link: '#'
  },
  {
    id: 'prepare-5',
    title: '一周备孕营养菜单',
    description: '按天规划的备孕营养搭配参考',
    image: './images/备孕5.jpg',
    category: '备孕',
    content: `
      <h2>轻负担又均衡的一周饮食示例</h2>
      <p class="mt-1 text-sm">核心思路：多样饮食、控制油盐糖、保证优质蛋白。</p>
      <div class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs md:text-sm">
        <div class="bg-emerald-50 p-3 rounded">
          <h3 class="font-semibold mb-1">早餐灵感</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li>燕麦牛奶 + 水煮蛋 + 番茄</li>
            <li>全麦面包 + 鳕鱼沙拉</li>
          </ul>
        </div>
        <div class="bg-rose-50 p-3 rounded">
          <h3 class="font-semibold mb-1">午餐灵感</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li>糙米饭 + 清蒸鱼 + 两份蔬菜</li>
            <li>鸡胸肉沙拉碗</li>
          </ul>
        </div>
        <div class="bg-amber-50 p-3 rounded">
          <h3 class="font-semibold mb-1">晚餐灵感</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li>少油少盐家常菜 + 紫薯</li>
            <li>蔬菜汤 + 少量主食</li>
          </ul>
        </div>
      </div>
    `,
    link: '#'
  },
  {
    id: 'prepare-6',
    title: '疫苗与用药安全速查表',
    description: '常见疫苗与备孕期用药注意事项',
    image: './images/备孕6.jpg',
    category: '备孕',
    content: `
      <h2>备孕阶段常见疫苗/用药小贴士</h2>
      <div class="mt-2 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs md:text-sm">
        <div class="bg-sky-50 p-3 rounded">
          <h3 class="font-semibold mb-1">推荐提前完成的疫苗</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li>风疹、麻疹、腮腺炎联合疫苗</li>
            <li>乙肝疫苗（如既往未接种或抗体阴性）</li>
            <li>部分地区建议水痘疫苗</li>
          </ul>
        </div>
        <div class="bg-red-50 p-3 rounded">
          <h3 class="font-semibold mb-1">关于用药</h3>
          <p>任何长期用药或准备使用中成药/保健品时，务必先咨询医生，不要自行停药或加量。</p>
        </div>
      </div>
    `,
    link: '#'
  },
  {
    id: 'prepare-7',
    title: '备孕情绪减压练习',
    description: '3 分钟在家可做的身心放松方案',
    image: './images/备孕7.jpg',
    category: '备孕',
    content: `
      <h2>把备孕焦虑变成可管理的小情绪</h2>
      <p class="mt-1 text-sm">每天抽出 3–5 分钟，做一个简单的呼吸和身体扫描练习。</p>
      <ol class="list-decimal pl-5 mt-2 space-y-1 text-sm">
        <li>找一个安静角落，坐下或躺下，闭上眼睛。</li>
        <li>缓慢吸气 4 秒、停留 4 秒、呼气 6 秒，重复 10 次。</li>
        <li>从头到脚感受身体紧张的部位，刻意放松。</li>
      </ol>
      <p class="mt-3 text-xs text-gray-500">如果出现持续失眠、情绪低落超过 2 周，建议寻求专业心理支持。</p>
    `,
    link: '#'
  },

  // === 怀孕模式 (8项) ===
  {
    id: 'pregnancy-1',
    title: '完整孕期产检日历',
    description: '按孕周自动生成的产检时间表',
    image: './images/怀孕1.jpg',
    category: '怀孕',
    content: `
      <h2>你的专属产检时间轴</h2>
      <p class="mt-1 text-sm">根据预产期自动标记每一次重要产检并提醒。</p>
      <div class="mt-3 overflow-x-auto">
        <table class="min-w-full border text-xs md:text-sm">
          <thead class="bg-gray-50">
            <tr>
              <th class="border p-2">孕周</th>
              <th class="border p-2">建议检查</th>
              <th class="border p-2">重点关注</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border p-2">6–8 周</td>
              <td class="border p-2">B 超确认孕周及胎心</td>
              <td class="border p-2">排除宫外孕、多胎等情况</td>
            </tr>
            <tr>
              <td class="border p-2">11–13⁺⁶ 周</td>
              <td class="border p-2">NT、早孕筛查</td>
              <td class="border p-2">唐氏综合征相关风险评估</td>
            </tr>
            <tr>
              <td class="border p-2">20–24 周</td>
              <td class="border p-2">系统超声（大排畸）</td>
              <td class="border p-2">胎儿结构发育检查</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    link: '#'
  },
  {
    id: 'pregnancy-2',
    title: '孕期饮食红绿灯',
    description: '一张表看懂能吃、慎吃和需要避免的食物',
    image: './images/怀孕2.jpg',
    category: '怀孕',
    content: `
      <h2>吃得安心，也吃得愉快</h2>
      <div class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs md:text-sm">
        <div class="bg-emerald-50 p-3 rounded">
          <h3 class="font-semibold mb-1">✅ 绿灯食物</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li>新鲜蔬菜水果</li>
            <li>深海鱼、瘦肉、鸡蛋、豆制品</li>
            <li>全谷物、粗粮</li>
          </ul>
        </div>
        <div class="bg-amber-50 p-3 rounded">
          <h3 class="font-semibold mb-1">⚠️ 黄灯食物</h3>
          <p>咖啡、奶茶、甜点等不必完全禁止，但需控制频次和分量。</p>
        </div>
        <div class="bg-red-50 p-3 rounded">
          <h3 class="font-semibold mb-1">⛔ 红灯食物</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li>生食海鲜、半熟鸡蛋</li>
            <li>未巴氏杀菌乳制品</li>
            <li>酒精类饮品</li>
          </ul>
        </div>
      </div>
    `,
    link: '#'
  },
  {
    id: 'pregnancy-3',
    title: '胎动 & 胎心安心面板',
    description: '记录胎动与胎心趋势，让变化有迹可循',
    image: './images/怀孕3.jpg',
    category: '怀孕',
    content: `
      <h2>用数据守护宝宝的每一次小踢腿</h2>
      <p class="mt-1 text-sm">从 28 周左右开始，可以尝试每天记录胎动。</p>
      <ul class="list-disc pl-5 mt-2 text-sm space-y-1">
        <li>早、中、晚各选择 1 小时进行「胎动计数」</li>
        <li>系统自动生成 7 天趋势图，帮你看整体变化</li>
        <li>明显少于平时或突然完全感觉不到时，及时就医</li>
      </ul>
      <div class="mt-3 p-3 bg-sky-50 rounded text-xs text-gray-700">
        <p><strong>注意：</strong>任何让你感到「不安」的改变，都值得联系医生确认，而不是自己硬扛。</p>
      </div>
    `,
    link: '#'
  },
  {
    id: 'pregnancy-4',
    title: '孕妈睡眠守护计划',
    description: '改善入睡困难和夜醒的小工具箱',
    image: './images/怀孕4.jpg',
    category: '怀孕',
    content: `
      <h2>睡不好时，这几个习惯可以帮你一点点改善</h2>
      <div class="mt-2 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <div class="bg-indigo-50 p-3 rounded">
          <h3 class="font-semibold mb-1">睡前 1 小时</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li>减少手机、平板等强光刺激</li>
            <li>喝一小杯温水，避免大量饮水</li>
            <li>做 5–10 分钟轻柔拉伸</li>
          </ul>
        </div>
        <div class="bg-purple-50 p-3 rounded">
          <h3 class="font-semibold mb-1">夜间醒来时</h3>
          <p>不急着看时间，做几次深呼吸，如果难以再入睡可听舒缓音频帮助放松。</p>
        </div>
      </div>
    `,
    link: '#'
  },
  {
    id: 'pregnancy-5',
    title: '待产包智能清单',
    description: '根据医院要求自动生成待产包 checklist',
    image: './images/怀孕5.jpg',
    category: '怀孕',
    content: `
      <h2>不多带、不少带，刚刚好的一份待产包</h2>
      <p class="mt-1 text-sm">按照「妈妈用品」「宝宝用品」「证件资料」分类勾选。</p>
      <div class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs md:text-sm">
        <div class="bg-rose-50 p-3 rounded">
          <h3 class="font-semibold mb-1">妈妈用品</h3>
          <p>哺乳文胸、一次性内裤、吸管杯、护肤品、小毛巾等。</p>
        </div>
        <div class="bg-sky-50 p-3 rounded">
          <h3 class="font-semibold mb-1">宝宝用品</h3>
          <p>连体衣、包被、纸尿裤、湿巾、小帽子、指甲剪等。</p>
        </div>
        <div class="bg-amber-50 p-3 rounded">
          <h3 class="font-semibold mb-1">证件资料</h3>
          <p>身份证、医保卡、产检本、住院押金等重要文件。</p>
        </div>
      </div>
    `,
    link: '#'
  },
  {
    id: 'pregnancy-6',
    title: '妊娠纹温和护理指南',
    description: '从预防到淡化的全阶段策略',
    image: './images/怀孕6.jpg',
    category: '怀孕',
    content: `
      <h2>妊娠纹不是「失败」，而是身体的成长痕迹</h2>
      <div class="mt-2 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs md:text-sm text-center">
        <div>
          <div class="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1">1</div>
          <p>孕 12 周起开始基础保湿</p>
        </div>
        <div>
          <div class="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1">2</div>
          <p>重点照顾腹部、臀部和大腿</p>
        </div>
        <div>
          <div class="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1">3</div>
          <p>配合温和按摩而非用力搓揉</p>
        </div>
        <div>
          <div class="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1">4</div>
          <p>避免含维 A 类刺激成分</p>
        </div>
      </div>
      <p class="mt-3 text-xs text-gray-600">如出现明显瘙痒、红疹或其他皮肤不适，请及时就诊皮肤科或产科。</p>
    `,
    link: '#'
  },
  {
    id: 'pregnancy-7',
    title: '孕期体重曲线助手',
    description: '根据孕前 BMI 生成个性化增重区间',
    image: './images/怀孕7.jpg',
    category: '怀孕',
    content: `
      <h2>不追求「瘦」，也不放任「失控」</h2>
      <p class="mt-1 text-sm">系统会根据孕前 BMI 提示建议的总增重范围。</p>
      <ul class="list-disc pl-5 mt-2 text-sm space-y-1">
        <li>每周记录一次体重，自动绘制趋势曲线</li>
        <li>连续两周增重明显超出或低于范围将给出提示</li>
        <li>配合饮食和运动模块，进行温和调整</li>
      </ul>
    `,
    link: '#'
  },
  {
    id: 'pregnancy-8',
    title: '分娩方式决策小助手',
    description: '整理你和医生讨论分娩方式时的关键问题',
    image: './images/怀孕8.jpg',
    category: '怀孕',
    content: `
      <h2>和医生一起做出适合自己的分娩决定</h2>
      <p class="mt-1 text-sm">非简单「顺产 vs 剖宫产」，而是综合评估风险和偏好。</p>
      <div class="mt-2 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs md:text-sm">
        <div class="bg-sky-50 p-3 rounded">
          <h3 class="font-semibold mb-1">可以提前准备的问题</h3>
          <ul class="list-disc pl-5 space-y-1">
            <li>目前胎位、骨盆情况是否适合阴道分娩？</li>
            <li>有哪些可能需要紧急剖宫产的情况？</li>
            <li>是否支持无痛分娩、导乐等选择？</li>
          </ul>
        </div>
        <div class="bg-rose-50 p-3 rounded">
          <h3 class="font-semibold mb-1">你可以记录的个人考虑</h3>
          <p>如疼痛耐受度、以往手术史、家庭支持等，方便与医生充分沟通。</p>
        </div>
      </div>
    `,
    link: '#'
  },

  // === 育儿模式 (5项) ===
  {
    id: 'parenting-1',
    title: '宝宝疫苗与儿保时间表',
    description: '一张时间轴掌握疫苗和儿保安排',
    image: './images/育儿1.jpg',
    category: '育儿',
    content: `
      <h2>不再临时翻纸质本，一屏看清接种计划</h2>
      <p class="mt-1 text-sm">根据宝宝出生日期自动生成疫苗和儿保时间表。</p>
      <div class="mt-3 overflow-x-auto">
        <table class="min-w-full border text-xs md:text-sm">
          <thead class="bg-gray-50">
            <tr>
              <th class="border p-2">月龄</th>
              <th class="border p-2">疫苗/检查</th>
              <th class="border p-2">备注</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border p-2">出生–1 月</td>
              <td class="border p-2">乙肝、卡介苗等</td>
              <td class="border p-2">多为免费计划疫苗</td>
            </tr>
            <tr>
              <td class="border p-2">2–6 月</td>
              <td class="border p-2">百白破、脊灰等</td>
              <td class="border p-2">部分可选自费疫苗</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    link: '#'
  },
  {
    id: 'parenting-2',
    title: '月龄辅食进阶计划',
    description: '从泥糊到手指食物的循序渐进方案',
    image: './images/育儿2.jpg',
    category: '育儿',
    content: `
      <h2>按月龄慢慢解锁宝宝的餐桌</h2>
      <div class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs md:text-sm">
        <div class="bg-amber-50 p-3 rounded text-center">
          <h3 class="font-semibold mb-1">6 月+</h3>
          <p>从强化铁米粉、蔬菜泥、水果泥开始，少量多次尝试。</p>
        </div>
        <div class="bg-emerald-50 p-3 rounded text-center">
          <h3 class="font-semibold mb-1">7–8 月</h3>
          <p>添加肉泥、蛋黄，注意逐一尝试、观察过敏。</p>
        </div>
        <div class="bg-sky-50 p-3 rounded text-center">
          <h3 class="font-semibold mb-1">9–12 月</h3>
          <p>软饭、碎菜和手指食物，鼓励自主进食。</p>
        </div>
      </div>
      <p class="mt-3 text-xs text-gray-600">蜂蜜、整颗坚果、高盐高糖食品仍需避免。</p>
    `,
    link: '#'
  },
  {
    id: 'parenting-3',
    title: '科学睡眠作息时刻表',
    description: '不同时期宝宝推荐睡眠总时长参考',
    image: './images/育儿3.jpg',
    category: '育儿',
    content: `
      <h2>让「作息表」替你背锅，而不是父母互相指责</h2>
      <div class="mt-3 overflow-x-auto">
        <table class="min-w-full border text-xs md:text-sm">
          <thead class="bg-gray-50">
            <tr>
              <th class="border p-2">月龄</th>
              <th class="border p-2">建议总睡眠时长</th>
              <th class="border p-2">白天小睡次数</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border p-2">0–3 月</td>
              <td class="border p-2">14–17 小时</td>
              <td class="border p-2">多次不规律</td>
            </tr>
            <tr>
              <td class="border p-2">4–6 月</td>
              <td class="border p-2">12–15 小时</td>
              <td class="border p-2">3–4 次</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-3 text-xs text-gray-600">每个宝宝都有差异，作息表是参考，而不是压力来源。</p>
    `,
    link: '#'
  },
  {
    id: 'parenting-4',
    title: '家庭早教互动卡片',
    description: '按月龄推荐亲子游戏和互动方式',
    image: './images/育儿4.jpg',
    category: '育儿',
    content: `
      <h2>玩耍就是最好的早教</h2>
      <div class="mt-2 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <div class="bg-violet-50 p-3 rounded">
          <h3 class="font-semibold mb-1">0–6 月</h3>
          <ul class="list-disc pl-5 space-y-1 text-xs md:text-sm">
            <li>黑白卡、简单摇铃，刺激视觉与听觉</li>
            <li>俯趴练习，帮助抬头翻身</li>
          </ul>
        </div>
        <div class="bg-pink-50 p-3 rounded">
          <h3 class="font-semibold mb-1">6–12 月</h3>
          <ul class="list-disc pl-5 space-y-1 text-xs md:text-sm">
            <li>藏猫猫、模仿拍手，练习回应与等待</li>
            <li>安全的大颗粒积木，发展精细动作</li>
          </ul>
        </div>
      </div>
    `,
    link: '#'
  },
  {
    id: 'parenting-5',
    title: '成长相册与里程碑',
    description: '记录每一次翻身、爬行和叫「妈妈」',
    image: './images/育儿5.jpg',
    category: '育儿',
    content: `
      <h2>把宝宝的成长，变成一条温柔的时间线</h2>
      <p class="mt-1 text-sm">你可以为每一个关键瞬间配上一张照片和一句话。</p>
      <ul class="list-disc pl-5 mt-2 text-sm space-y-1">
        <li>第一次抬头、翻身、独坐、爬行、走路</li>
        <li>第一次叫出「爸爸」「妈妈」</li>
        <li>第一次和你说「我爱你」</li>
      </ul>
      <p class="mt-3 text-xs text-gray-600">当你感到辛苦的时候，翻开这条时间线，会看到自己已经走了多远。</p>
    `,
    link: '#'
  }
];
