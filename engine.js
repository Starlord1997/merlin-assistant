// ============================================================
// 梅林小助手 - 游戏引擎 v8 (v45)
// ============================================================

const ROLES = {
  seer:            { name:'预言家',     icon:'🔮', team:'god', desc:'每晚查验一名玩家阵营' },
  witch:           { name:'女巫',       icon:'🧪', team:'god', desc:'一瓶解药，一瓶毒药' },
  hunter:          { name:'猎人',       icon:'🏹', team:'god', desc:'死亡时可开枪带走一人' },
  guard:           { name:'守卫',       icon:'🛡️', team:'god', desc:'每晚守护一人，不可连守同一人' },
  idiot:           { name:'白神',       icon:'🧠', team:'god', desc:'被放逐可翻牌免死，失去投票权' },
  knight:          { name:'骑士',       icon:'⚔️', team:'god', desc:'发言阶段可决斗一名玩家' },
  dreamweaver:     { name:'摄梦人',     icon:'😴', team:'god', desc:'每晚与一人梦境相连，禁止空摄自摄' },
  mechanist:       { name:'机械狼',     icon:'⚙️', team:'god', desc:'首夜学习一名玩家，获得其身份和技能' },
  mechanist_wolf:     { name:'双爪狼',     icon:'⚙️🐺', team:'wolf', desc:'机械狼学习狼人，其他狼死完后双刀' },
  mechanist_villager: { name:'机械平民',   icon:'⚙️👤', team:'god',  desc:'机械狼学习平民，无特殊能力' },
  mechanist_witch:    { name:'机械女巫',   icon:'⚙️🧪', team:'god',  desc:'机械狼学习女巫，有一瓶毒药' },
  mechanist_hunter:   { name:'机械猎人',   icon:'⚙️🏹', team:'god',  desc:'机械狼学习猎人，非被毒可开枪' },
  mechanist_guard:    { name:'机械守卫',   icon:'⚙️🛡️', team:'god',  desc:'机械狼学习守卫，可守人；女巫毒守护目标则弹死女巫' },
  mechanist_necromancer:{ name:'机械通灵师',icon:'⚙️👻', team:'god',  desc:'机械狼学习通灵师，第二晚起查具体身份' },
  necromancer:     { name:'通灵师',     icon:'👻', team:'god', desc:'每晚查验一名玩家的具体身份' },
  miracle_merchant:{ name:'奇迹商人',   icon:'✨', team:'god', desc:'赠予技能（给错则自己死亡）' },
  blood_mix:       { name:'混血儿',     icon:'🧬', team:'god', desc:'首夜绑定一人，对方死则你死' },
  magic_mirror:    { name:'魔镜少女',   icon:'🪞', team:'god', desc:'查验具体身份及是否被转化' },
  white_cat:       { name:'白猫',       icon:'🐱', team:'god', desc:'出局可翻牌续命多存活一轮' },
  pufferfish:      { name:'河豚',       icon:'🐡', team:'god', desc:'被投票出局能翻牌反弹伤害' },
  bear:            { name:'熊',         icon:'🐻', team:'god', desc:'早晨左右有狼则咆哮' },
  lonely_girl:     { name:'孤独少女',   icon:'👧', team:'god', desc:'首夜选定榜样，全程跟随榜样阵营' },
  werewolf:        { name:'狼人',       icon:'🐺', team:'wolf', desc:'每晚选择击杀目标' },
  wolf_king:       { name:'狼王',       icon:'👑', team:'wolf', desc:'死亡时可开枪（被毒除外）' },
  gargoyle:        { name:'觉醒石像鬼', icon:'🗿', team:'wolf', desc:'首夜将相邻一人转化为狼阵营' },
  hidden_wolf:     { name:'觉醒隐狼',   icon:'🌙', team:'wolf', desc:'首夜学习一人，被查验显示该身份' },
  villager:        { name:'平民',       icon:'👤', team:'villager', desc:'无特殊技能' },
};

const BOARDS = [
  { id:'ynhybb', name:'预女猎白混',   desc:'经典四神+混血儿', winCondition:'slaughter_edge',
    roles:['seer','witch','hunter','idiot','blood_mix','werewolf','werewolf','werewolf','werewolf','villager','villager','villager'] },
  { id:'ynhys',  name:'预女猎守',     desc:'经典四神守卫板', winCondition:'slaughter_edge',
    roles:['seer','witch','hunter','guard','werewolf','werewolf','werewolf','werewolf','villager','villager','villager','villager'] },
  { id:'qslw',   name:'骑士狼王',     desc:'骑士决斗+狼王反杀', winCondition:'slaughter_edge',
    roles:['knight','seer','witch','hunter','wolf_king','werewolf','werewolf','werewolf','villager','villager','villager','villager'] },
  { id:'smlw',   name:'摄梦狼王',     desc:'摄梦人+狼王', winCondition:'slaughter_edge',
    roles:['dreamweaver','seer','witch','hunter','wolf_king','werewolf','werewolf','werewolf','villager','villager','villager','villager'] },
  { id:'jxtls',  name:'机械狼通灵师', desc:'机械狼学习变身+通灵师（通女猎守）', winCondition:'slaughter_edge',
    roles:['mechanist','necromancer','witch','hunter','guard','werewolf','werewolf','werewolf','villager','villager','villager','villager'] },
  { id:'qjsr',   name:'奇迹商人',     desc:'奇迹商人+经典板', winCondition:'standard',
    roles:['miracle_merchant','seer','witch','hunter','werewolf','werewolf','werewolf','werewolf','villager','villager','villager','villager'] },
  { id:'fsdy',   name:'风声谍影',     desc:'熊+魔镜+白猫+河豚+石像鬼+隐狼+孤独少女', winCondition:'standard',
    roles:['seer','witch','dreamweaver','white_cat','pufferfish','bear','magic_mirror','lonely_girl','hunter',
           'gargoyle','gargoyle','hidden_wolf'] },
  { id:'dbds',   name:'盗宝大师',     desc:'敬请期待', winCondition:'standard',
    roles:['villager','villager','villager','villager','villager','villager','werewolf','werewolf','werewolf','werewolf'] },
];

const NIGHT_PHASES = [
  'mechanist',       // 机械狼首夜学习
  'gargoyle',        // 石像鬼转化（首夜）
  'lonely_girl',     // 孤独少女选榜样（首夜）
  'guard',           // 守卫
  'mechanist_guard', // 机械守卫（一次性）
  'wolf',            // 狼刀（石像鬼/转化者带刀）
  'hidden_wolf',     // 隐狼学习（首夜）/确认带刀+技能发动（非首夜，在狼刀之后）
  'seer',            // 预言家
  'magic_mirror',    // 魔镜少女
  'witch',           // 女巫
  'mechanist_witch', // 机械女巫毒药（一次性）
  'dreamweaver',     // 摄梦人
  'hunter_confirm',  // 猎人确认状态（摄梦后确认，双摄出局不能开枪）
  'necromancer',     // 通灵师
  'mechanist_necromancer', // 机械通灵师
  'miracle_merchant', // 奇迹商人
  'blood_mix',        // 混血儿
  'idiot_confirm',    // 白神确认
  'converted_kill',   // 转化者带刀（仅最后一狼时）
];

const PHASE_ROLE_MAP = {
  gargoyle:'gargoyle', hidden_wolf:'hidden_wolf', wolf:'werewolf',
  seer:'seer', magic_mirror:'magic_mirror', witch:'witch',
  guard:'guard', mechanist_guard:'mechanist_guard', dreamweaver:'dreamweaver',
  mechanist:'mechanist', mechanist_witch:'mechanist_witch',
  necromancer:'necromancer', mechanist_necromancer:'mechanist_necromancer',
  miracle_merchant:'miracle_merchant',
  blood_mix:'blood_mix', idiot_confirm:'idiot', hunter_confirm:'hunter',
  lonely_girl:'lonely_girl', converted_kill:'converted_kill',
};

// ============================================================
class WerewolfGame {
  constructor() {
    this.players = [];
    this.day = 0;
    this.phase = 'setup';
    this.boardId = null;
    this.nightActions = {};
    this.lastGuardTarget = null;
    this.history = [];
    this.police = null;
    this.policeCandidates = [];
    this.whiteCatExtraDay = null;
    this.bearGrowled = false;
    this.bearGrowledSnapshot = null;
    this.gargoyleConversions = [];
    this.hiddenWolfLearned = null;
    this.hiddenWolfRole = null;
    this.hiddenWolfSkillTarget = null;
    this.hiddenWolfKillTarget = null;
    this.currentGargoyleIdx = 0;
    this.witchAntidoteUsed = false;
    this.witchPoisonUsed = false;
    this.merchantDied = false;
    this.merchantTarget = null;
    this.merchantSkill = null;
    this.pufferfishVoters = [];
    this.bloodMixInfo = null;
    this.lastDreamweaverTarget = null;
    this.currentDreamweaverTarget = null;
    // 机械狼相关状态
    this.mechanistLearned = null;
    this.mechanistRole = null;
    this.mechanistWitchPoisonUsed = false;
    this.mechanistGuardLastTarget = null;
    this.mechanistGuardUsed = false;
    this.mechanistHunterShotUsed = false;
    this.necromancerChecked = [];
    this.mechanistNecromancerChecked = [];
    // 孤独少女
    this.lonelyGirlTarget = null;
    // 白猫翻牌失效标记
    this.whiteCatLostAbility = false;
  }

  init(boardId, playerCount) {
    var board = null;
    for (var i = 0; i < BOARDS.length; i++) {
      if (BOARDS[i].id === boardId) { board = BOARDS[i]; break; }
    }
    if (!board) return false;

    this.boardId = boardId;
    this.day = 0;
    this.phase = 'setup';
    this.nightActions = {};
    this.lastGuardTarget = null;
    this.history = [];
    this.police = null;
    this.policeCandidates = [];
    this.whiteCatExtraDay = null;
    this.bearGrowled = false;
    this.bearGrowledSnapshot = null;
    this.gargoyleConversions = [];
    this.hiddenWolfLearned = null;
    this.hiddenWolfRole = null;
    this.hiddenWolfSkillTarget = null;
    this.hiddenWolfKillTarget = null;
    this.currentGargoyleIdx = 0;
    this.witchAntidoteUsed = false;
    this.witchPoisonUsed = false;
    this.merchantDied = false;
    this.merchantTarget = null;
    this.merchantSkill = null;
    this.pufferfishVoters = [];
    this.bloodMixInfo = null;
    this.lastDreamweaverTarget = null;
    this.currentDreamweaverTarget = null;
    this.mechanistLearned = null;
    this.mechanistRole = null;
    this.mechanistWitchPoisonUsed = false;
    this.mechanistGuardLastTarget = null;
    this.mechanistGuardUsed = false;
    this.mechanistHunterShotUsed = false;
    this.necromancerChecked = [];
    this.mechanistNecromancerChecked = [];
    this.lonelyGirlTarget = null;
    this.whiteCatLostAbility = false;

    var roles = board.roles.slice(0, playerCount);
    // >12人角色扩展：按 [平民, 狼人, 平民, 平民] 4人循环
    if (roles.length < playerCount) {
      var extraCycle = ['villager', 'werewolf', 'villager', 'villager'];
      while (roles.length < playerCount) {
        roles.push(extraCycle[(roles.length - board.roles.length) % 4]);
      }
    }
    for (var i = roles.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = roles[i]; roles[i] = roles[j]; roles[j] = t;
    }
    this.players = [];
    for (var n = 0; n < playerCount; n++) {
      this.players.push({
        id: n, name: (n+1) + '号玩家', role: roles[n],
        alive: true, deathByPoison: false, deathDay: null, deathReason: null,
        recruited: false, whiteCatDead: false, idiotRevealed: false,
        hasSkill: false
      });
    }
    return true;
  }

  getPlayerById(id) {
    for (var i = 0; i < this.players.length; i++) {
      if (this.players[i].id === id) return this.players[i];
    }
    return null;
  }

  getAlivePlayers() {
    return this.players.filter(function(p){ return p.alive; });
  }

  getAliveRole(roleId) {
    return this.players.filter(function(p){ return p.role === roleId && p.alive; });
  }

  getRoleName(roleId) {
    return ROLES[roleId] ? ROLES[roleId].name : roleId;
  }

  getRoleIcon(roleId) {
    return ROLES[roleId] ? ROLES[roleId].icon : '❓';
  }

  // 判断是否是场上"最后一狼"（最后一个有狼阵营身份的角色）
  isLastWolfStanding() {
    var wolfCount = 0;
    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      if (!p.alive) continue;
      if (this.isWolfTeam(p)) wolfCount++;
    }
    return wolfCount === 1;
  }

  // 判断转化者是否为"最后一狼"（场上只剩这一个狼阵营）
  isConvertedLastWolf(p) {
    if (!p.recruited) return false;
    return this.isLastWolfStanding();
  }

  // 判断原始狼（非转化者）是否还有存活的
  hasAliveOriginalWolves() {
    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      if (!p.alive) continue;
      if (p.role === 'werewolf' || p.role === 'wolf_king' || p.role === 'gargoyle' || p.role === 'hidden_wolf') return true;
    }
    return false;
  }

  // 判断是否还有存活的非转化者狼（用于隐狼/石像鬼判断刀权）
  hasAliveNonConvertedWolves() {
    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      if (!p.alive) continue;
      if (!p.recruited && (p.role === 'werewolf' || p.role === 'wolf_king' || p.role === 'gargoyle')) return true;
    }
    return false;
  }

  // 狼队禁刀：风声谍影板子已取消禁刀，改为刀权优先级
  isWolfKillBanned() {
    return false;
  }

  // 获取当前谁有刀权（风声谍影板子）
  // 返回: 'gargoyle' | 'hidden_wolf' | 'converted' | 'werewolf' | 'mechanist' | null
  getCurrentKillHolder() {
    // 1. 有石像鬼存活 → 石像鬼有刀权
    if (this.getAliveRole('gargoyle').length > 0) return 'gargoyle';
    // 2. 无石像鬼，隐狼存活 → 隐狼有刀权
    if (this.getAliveRole('hidden_wolf').length > 0) return 'hidden_wolf';
    // 3. 无石像鬼无隐狼，转化者只剩1个 → 转化者有刀权
    var aliveConverted = this.players.filter(function(p){ return p.alive && p.recruited; });
    if (aliveConverted.length === 1) return 'converted';
    // 4. 普通狼人有刀权
    if (this.getAliveRole('werewolf').length > 0 || this.getAliveRole('wolf_king').length > 0) return 'werewolf';
    // 5. 机械狼
    if (this.mechanistRole && this.isMechanistWolfUnlocked()) {
      var mechP = this.getMechanistPlayer();
      if (mechP && mechP.alive) return 'mechanist';
    }
    return null;
  }

  getDisplayRole(p) {
    // 隐狼：显示学习的身份
    if (p.role === 'hidden_wolf' && this.hiddenWolfLearned !== null) {
      var l = this.getPlayerById(this.hiddenWolfLearned);
      if (l) return l.role;
    }
    // 机械师变身后：查验时显示对应身份
    if (p.role === 'mechanist' && this.mechanistRole !== null && this.mechanistLearned === p.id) {
      var displayMap = {
        mechanist_wolf:       'mechanist_wolf',
        mechanist_villager:   'villager',
        mechanist_witch:      'witch',
        mechanist_hunter:     'hunter',
        mechanist_guard:      'guard',
        mechanist_necromancer:'necromancer',
      };
      return displayMap[this.mechanistRole] || p.role;
    }
    return p.role;
  }

  getMechanistDisplayName(p) {
    if (p.role === 'mechanist' && this.mechanistRole !== null) {
      var nameMap = {
        mechanist_wolf:       '双爪狼',
        mechanist_villager:   '平民',
        mechanist_witch:      '女巫',
        mechanist_hunter:     '猎人',
        mechanist_guard:      '守卫',
        mechanist_necromancer:'通灵师',
      };
      return nameMap[this.mechanistRole] || '机械狼';
    }
    return null;
  }

  // 获取玩家阵营（考虑转化、孤独少女等）
  getTeam(p) {
    // 孤独少女：跟随榜样阵营（即使被转化也跟榜样）
    if (p.role === 'lonely_girl' && this.lonelyGirlTarget !== null) {
      var target = this.getPlayerById(this.lonelyGirlTarget);
      if (target) {
        if (target.recruited) return 'wolf';
        var tr = ROLES[target.role];
        return tr ? tr.team : 'villager';
      }
    }
    // 隐狼学了好人，查验时显示好人阵营（但阵营本身仍是wolf，这里仅用于setSeerCheck覆盖）
    // 转化者归狼阵营（但孤独少女例外，上面已处理）
    if (p.recruited) return 'wolf';
    // 机械狼学到狼之后归狼阵营
    if (p.role === 'mechanist' && this.mechanistRole === 'mechanist_wolf' && this.mechanistLearned === p.id) return 'wolf';
    var r = ROLES[p.role];
    return r ? r.team : 'villager';
  }

  isWolfTeam(p) {
    return this.getTeam(p) === 'wolf';
  }

  // 判断转化者是否有刀权
  convertedHasKillRight(p) {
    if (!p.recruited) return false;
    return this.isConvertedLastWolf(p);
  }

  phaseIsActive(phase) {
    var rid = PHASE_ROLE_MAP[phase];
    if (!rid) return false;
    // 仅首夜的角色
    if (['blood_mix','gargoyle','idiot_confirm','lonely_girl'].indexOf(phase) >= 0 && this.day > 1) return false;
    // 隐狼每晚都睁眼（不再仅首夜）
    if (phase === 'hidden_wolf') {
      return this.getAliveRole('hidden_wolf').length > 0;
    }
    // 机械狼只在首夜且尚未变身时激活
    if (phase === 'mechanist') {
      if (this.day > 1) return false;
      return this.getAliveRole('mechanist').length > 0;
    }
    // 机械守卫
    if (phase === 'mechanist_guard') {
      if (this.mechanistRole !== 'mechanist_guard') return false;
      if (this.mechanistGuardUsed) return false;
      if (this.day < 2) return false;
      var mg = this.getMechanistPlayer();
      return !!(mg && mg.alive);
    }
    // 机械女巫
    if (phase === 'mechanist_witch') {
      if (this.mechanistRole !== 'mechanist_witch') return false;
      if (this.mechanistWitchPoisonUsed) return false;
      if (this.day < 2) return false;
      var mw = this.getMechanistPlayer();
      return !!(mw && mw.alive);
    }
    // 机械通灵师
    if (phase === 'mechanist_necromancer') {
      if (this.mechanistRole !== 'mechanist_necromancer') return false;
      if (this.day < 2) return false;
      var mn = this.getMechanistPlayer();
      return !!(mn && mn.alive);
    }
    // 转化者带刀阶段（仅最后一个转化者有刀权时）
    if (phase === 'converted_kill') {
      return this.getCurrentKillHolder() === 'converted';
    }
    // 狼刀阶段：石像鬼/普通狼人/机械狼有刀权时执行
    // 隐狼有刀权时在 hidden_wolf 阶段处理击杀
    // 转化者有刀权时在 converted_kill 阶段处理击杀
    // 风声谍影：即使石像鬼全死也要执行wolf阶段（伪装有石像鬼存活，防止好人推断信息）
    if (phase === 'wolf') {
      var holder = this.getCurrentKillHolder();
      if (holder === 'gargoyle' || holder === 'werewolf' || holder === 'mechanist') return true;
      if (this.boardId === 'fsdy') return true;
      return false;
    }
    // 通用：检查该 phase 对应角色的存活玩家
    // 如果所有存活的对应角色玩家都是"最后一狼的转化者"，则他们失去原技能，返回 false
    var aliveForRole = this.getAliveRole(rid);
    if (aliveForRole.length === 0) return false;
    var allConverted = aliveForRole.every(function(p){ return p.recruited && this.isConvertedLastWolf(p); }.bind(this));
    if (allConverted) return false;
    return true;
  }

  hasMoreGargoyles() {
    return this.currentGargoyleIdx < this.getAliveRole('gargoyle').length;
  }

  getCurrentGargoyle() {
    var g = this.getAliveRole('gargoyle');
    return (this.currentGargoyleIdx < g.length) ? g[this.currentGargoyleIdx] : null;
  }

  getNextNightPhase() {
    var idx = NIGHT_PHASES.indexOf(this.phase);
    if (idx < 0) idx = -1;
    for (var i = idx + 1; i < NIGHT_PHASES.length; i++) {
      if (this.phaseIsActive(NIGHT_PHASES[i])) return NIGHT_PHASES[i];
    }
    return null;
  }

  getFirstActiveNightPhase() {
    for (var i = 0; i < NIGHT_PHASES.length; i++) {
      if (this.phaseIsActive(NIGHT_PHASES[i])) return NIGHT_PHASES[i];
    }
    return null;
  }

  startNight() {
    this.day++;
    this.nightActions = {};
    this.currentGargoyleIdx = 0;
    this.pufferfishVoters = [];
    this.hiddenWolfSkillTarget = null;
    this.hiddenWolfKillTarget = null;
    // 夜晚开始时预先计算熊咆哮结果（此时玩家状态是白天投票后的状态，尚未被夜间击杀）
    // bearGrowledSnapshot：null=板子无熊（不报），false=熊没咆哮，true=熊咆哮
    var hasBearInBoard = this.players.some(function(p){ return p.role === 'bear'; });
    if (!hasBearInBoard) {
      this.bearGrowledSnapshot = null; // 板子里根本没有熊，不显示熊信息
    } else {
      var bearAlive = this.getAliveRole('bear').length > 0;
      if (bearAlive) {
        this.checkBearGrowl(); // 内部会更新 this.bearGrowled
        this.bearGrowledSnapshot = this.bearGrowled; // 快照，防止resolveNight改变状态后误读
      } else {
        // 熊已死：固定报"没有咆哮"（熊死了就不会咆哮）
        this.bearGrowledSnapshot = false;
      }
    }
    // 白猫到期死亡
    if (this.whiteCatExtraDay && this.whiteCatExtraDay.day < this.day) {
      var wc = this.getPlayerById(this.whiteCatExtraDay.playerId);
      if (wc && wc.whiteCatDead) {
        wc.alive = false;
        wc.deathDay = this.day;
        wc.deathReason = '白猫到期';
        this.history.push({ day:this.day, action:'white_cat_death', playerId:wc.id });
        this.whiteCatExtraDay = null;
      }
    }
    // 更新白猫翻牌能力：仅剩最后狼牌时彻底丧失
    this.updateWhiteCatAbility();
    return { day: this.day };
  }

  // 检查白猫翻牌能力
  // 白猫翻牌失效条件：白猫被转化，且场上只剩白猫这一个狼（最后一狼带刀时失去翻牌）
  updateWhiteCatAbility() {
    var whiteCat = null;
    for (var i = 0; i < this.players.length; i++) {
      if (this.players[i].role === 'white_cat' && this.players[i].alive) {
        whiteCat = this.players[i];
        break;
      }
    }
    // 白猫没被转化，翻牌能力始终有效
    if (!whiteCat || !whiteCat.recruited) {
      this.whiteCatLostAbility = false;
      return;
    }
    // 白猫被转化了，检查是否是最后一狼
    var wolfCount = 0;
    for (var i = 0; i < this.players.length; i++) {
      if (this.players[i].alive && this.isWolfTeam(this.players[i])) wolfCount++;
    }
    this.whiteCatLostAbility = (wolfCount <= 1);
  }

  // ---- 狼人 ----
  setWolfKill(tid, secondTarget) {
    this.nightActions.wolfKill = tid;
    if (secondTarget !== undefined && secondTarget !== null) {
      this.nightActions.wolfKill2 = secondTarget;
    }
  }
  wolfNoKill() { this.nightActions.wolfKill = null; }

  // ---- 预言家 ----
  setSeerCheck(tid) {
    this.nightActions.seerCheck = tid;
    var t = this.getPlayerById(tid);

    // 首夜：转化者查验显示好人（首夜未转化前判定为好人）
    if (this.day === 1 && t.recruited) {
      return { result:'好人阵营', team:'god' };
    }

    // 隐狼学了好人，查验显示好人阵营
    if (t.role === 'hidden_wolf' && this.hiddenWolfLearned !== null) {
      var learned = this.getPlayerById(this.hiddenWolfLearned);
      if (learned) {
        var lr = ROLES[learned.role];
        if (lr && (lr.team === 'god' || lr.team === 'villager')) {
          return { result:'好人阵营', team: lr.team };
        }
      }
    }

    var tm = this.getTeam(t);
    return { result: tm==='wolf'?'狼人阵营':'好人阵营', team: tm };
  }

  // ---- 魔镜少女 ----
  setMagicMirrorCheck(tid) {
    this.nightActions.magicMirrorCheck = tid;
    var t = this.getPlayerById(tid);
    var dr = this.getDisplayRole(t);
    return {
      displayRole: this.getRoleName(dr),
      displayIcon: this.getRoleIcon(dr),
      actualRole: this.getRoleName(t.role),
      actualIcon: this.getRoleIcon(t.role),
      isRecruited: t.recruited,
      team: this.getTeam(t)
    };
  }

  // ---- 女巫 ----
  setWitchAntidote() {
    if (this.witchAntidoteUsed) return false;
    this.nightActions.witchAntidote = true;
    this.witchAntidoteUsed = true;
    return true;
  }
  setWitchPoison(tid) {
    if (this.witchPoisonUsed) return false;
    this.nightActions.witchPoison = tid;
    this.witchPoisonUsed = true;
    return true;
  }
  setWitchSkip() { return true; }

  // ---- 守卫 ----
  setGuardProtect(tid) {
    this.nightActions.guardProtect = tid;
    this.lastGuardTarget = tid;
    return true;
  }
  setGuardEmpty() {
    this.nightActions.guardProtect = null;
    return true;
  }

  // ---- 摄梦人 ----
  setDreamweaver(tid) {
    this.nightActions.dreamweaver = tid;
    this.currentDreamweaverTarget = tid;
    return true;
  }

  // ---- 机械狼 ----
  setMechanistCheck(tid) {
    this.nightActions.mechanistCheck = tid;
    var t = this.getPlayerById(tid);
    return { isWolf: this.isWolfTeam(t), team: this.getTeam(t) };
  }

  setMechanistLearn(tid) {
    var mechanist = this.getAliveRole('mechanist')[0];
    if (!mechanist) return { success: false };
    var t = this.getPlayerById(tid);
    if (!t || !t.alive || t.id === mechanist.id) return { success: false, reason: '不能选择自己' };
    this.mechanistLearned = mechanist.id;
    var learnedRole = t.role;
    var roleMap = {
      werewolf: 'mechanist_wolf',
      wolf_king: 'mechanist_wolf',
      gargoyle: 'mechanist_wolf',
      hidden_wolf: 'mechanist_wolf',
      villager: 'mechanist_villager',
      witch: 'mechanist_witch',
      hunter: 'mechanist_hunter',
      guard: 'mechanist_guard',
      necromancer: 'mechanist_necromancer',
    };
    this.mechanistRole = roleMap[learnedRole] || 'mechanist_villager';
    this.nightActions.mechanistLearn = tid;
    return {
      success: true,
      learnedRole: learnedRole,
      mechanistRole: this.mechanistRole,
      targetName: t.name,
    };
  }

  getMechanistPlayer() {
    return this.players.find(function(p) { return p.role === 'mechanist'; }) || null;
  }

  isMechanistWolfUnlocked() {
    if (!this.mechanistRole) return false;
    var mechanistP = this.getMechanistPlayer();
    if (!mechanistP || !mechanistP.alive) return false;
    var otherWolves = this.players.filter(function(p) {
      return p.alive && p.id !== mechanistP.id &&
        (p.role === 'werewolf' || p.role === 'wolf_king' || p.role === 'gargoyle' || p.role === 'hidden_wolf');
    });
    return otherWolves.length === 0;
  }

  // ---- 机械守卫 ----
  setMechanistGuardProtect(tid) {
    if (this.mechanistGuardUsed) return false;
    this.nightActions.mechanistGuardProtect = tid;
    this.mechanistGuardLastTarget = tid;
    this.mechanistGuardUsed = true;
    return true;
  }
  setMechanistGuardEmpty() {
    this.nightActions.mechanistGuardProtect = null;
    return true;
  }

  // ---- 机械女巫毒药 ----
  setMechanistWitchPoison(tid) {
    if (this.mechanistWitchPoisonUsed) return false;
    this.nightActions.mechanistPoison = tid;
    this.mechanistWitchPoisonUsed = true;
    return true;
  }
  setMechanistWitchSkip() { return true; }

  // ---- 机械通灵师查验 ----
  setMechanistNecromancerCheck(tid) {
    if (this.mechanistNecromancerChecked.indexOf(tid) >= 0) return { success: false, reason: '不能重复查验同一人' };
    this.nightActions.mechanistNecromancerCheck = tid;
    var t = this.getPlayerById(tid);
    if (!t) return { success: false };
    this.mechanistNecromancerChecked.push(tid);
    var displayRole = this.getDisplayRole(t);
    return {
      success: true,
      playerId: tid,
      roleName: this.getRoleName(displayRole),
      roleIcon: this.getRoleIcon(displayRole),
      roleId: displayRole,
    };
  }

  // ---- 通灵师 ----
  setNecromancerCheck(tid) {
    if (this.necromancerChecked.indexOf(tid) >= 0) return { success: false, reason: '不能重复查验同一人' };
    this.nightActions.necromancerCheck = tid;
    var t = this.getPlayerById(tid);
    if (!t) return { success: false };
    this.necromancerChecked.push(tid);
    var displayRole = this.getDisplayRole(t);
    return {
      success: true,
      playerId: tid,
      roleName: this.getRoleName(displayRole),
      roleIcon: this.getRoleIcon(displayRole),
      roleId: displayRole,
    };
  }

  // ---- 奇迹商人 ----
  setMiracleMerchant(tid) {
    var t = this.getPlayerById(tid);
    if (!t) return { success:false, reason:'目标不存在' };
    this.merchantTarget = tid;
    var skills = ['seer','witch_antidote','witch_poison'];
    var skill = skills[Math.floor(Math.random()*skills.length)];
    this.merchantSkill = skill;
    t.hasSkill = true;
    if (this.isWolfTeam(t)) {
      var merchant = this.getAliveRole('miracle_merchant')[0];
      if (merchant) {
        merchant.alive = false;
        merchant.deathDay = this.day;
        this.merchantDied = true;
        this.history.push({ day:this.day, action:'merchant_death', playerId:merchant.id });
      }
      return { success:true, targetName:t.name, skill:skill, merchantDied:true };
    }
    return { success:true, targetName:t.name, skill:skill, merchantDied:false };
  }

  // ---- 混血儿 ----
  setBloodMix(tid) {
    this.nightActions.bloodMix = tid;
    var t = this.getPlayerById(tid);
    this.bloodMixInfo = { targetId: tid, targetTeam: t ? this.getTeam(t) : 'villager' };
    return true;
  }

  // ---- 石像鬼 ----
  setGargoyleConvert(tid) {
    var g = this.getCurrentGargoyle();
    if (!g) return false;
    var t = this.getPlayerById(tid);
    if (!t || !t.alive) return false;
    var gi = this.players.indexOf(g);
    var ti = this.players.indexOf(t);
    var diff = Math.abs(gi-ti);
    if (diff !== 1 && diff !== this.players.length-1) return false;
    t.recruited = true;
    this.gargoyleConversions.push({ day:this.day, gargoyleId:g.id, targetId:tid });
    this.currentGargoyleIdx++;
    return true;
  }

  // ---- 隐狼 ----
  setHiddenWolfLearn(tid) {
    var t = this.getPlayerById(tid);
    if (!t || !t.alive) return false;
    this.hiddenWolfLearned = tid;
    this.hiddenWolfRole = t.role;
    return true;
  }

  setHiddenWolfSkillTarget(tid) {
    this.hiddenWolfSkillTarget = tid;
    return true;
  }

  setHiddenWolfKillTarget(tid) {
    this.hiddenWolfKillTarget = tid;
    return true;
  }

  // 隐狼是否学了好人（用于熊咆哮判定）
  isHiddenWolfLearnedGood() {
    if (this.hiddenWolfLearned === null) return false;
    var t = this.getPlayerById(this.hiddenWolfLearned);
    if (!t) return false;
    var r = ROLES[t.role];
    return r && (r.team === 'god' || r.team === 'villager');
  }

  // ---- 孤独少女 ----
  setLonelyGirlTarget(tid) {
    var t = this.getPlayerById(tid);
    if (!t || !t.alive) return false;
    this.lonelyGirlTarget = tid;
    return true;
  }

  // ---- 熊咆哮 ----
  checkBearGrowl() {
    var bear = this.getAliveRole('bear')[0];
    if (!bear) { this.bearGrowled = false; return false; }
    var idx = this.players.indexOf(bear);
    var li = (idx-1+this.players.length) % this.players.length;
    var ri = (idx+1) % this.players.length;
    var left = this.players[li];
    var right = this.players[ri];
    // 熊自身为转化者时，一定会咆哮
    if (bear.recruited) { this.bearGrowled = true; return true; }
    // 学了好人的隐狼不会触发咆哮（仅限未被转化的隐狼；被转化的隐狼已归狼阵营，必然触发咆哮）
    var leftWolf = left.alive && this.isWolfTeam(left) && !(left.role === 'hidden_wolf' && !left.recruited && this.isHiddenWolfLearnedGood());
    var rightWolf = right.alive && this.isWolfTeam(right) && !(right.role === 'hidden_wolf' && !right.recruited && this.isHiddenWolfLearnedGood());
    this.bearGrowled = leftWolf || rightWolf;
    return this.bearGrowled;
  }

  // ---- 夜间结算 ----
  resolveNight() {
    var res = { deaths: [], saves: [] };
    var killed = this.nightActions.wolfKill;
    var killed2 = this.nightActions.wolfKill2;
    var guarded = this.nightActions.guardProtect;
    // 隐狼学了守卫的守护（当没有真正守卫或真正守卫空守时生效）
    var hwGuarded = this.nightActions.hiddenWolfGuardProtect;
    if((guarded === null || guarded === undefined) && hwGuarded !== null && hwGuarded !== undefined){
      guarded = hwGuarded;
    }
    var mguarded = this.nightActions.mechanistGuardProtect;
    var antidote = this.nightActions.witchAntidote;
    var poison = this.nightActions.witchPoison;
    var mpoison = this.nightActions.mechanistPoison;

    var dreamProtected = this.currentDreamweaverTarget;

    // 隐狼的击杀目标（当隐狼有刀权时）
    var hiddenWolfKill = this.hiddenWolfKillTarget;
    // 转化者的击杀目标（当转化者有刀权时）
    var convertedKill = this.nightActions.convertedKill;

    // 狼刀目标来源优先级：普通狼刀 > 隐狼刀 > 转化者刀
    var actualKill = killed;
    if (actualKill === null || actualKill === undefined) {
      if (hiddenWolfKill !== null && hiddenWolfKill !== undefined) {
        actualKill = hiddenWolfKill;
      } else if (convertedKill !== null && convertedKill !== undefined) {
        actualKill = convertedKill;
      }
    }

    // 检查连续两晚梦游同一人 → 双摄致死
    var dreamDoubleKill = false;
    if (dreamProtected !== null && dreamProtected !== undefined && dreamProtected === this.lastDreamweaverTarget) {
      var dkp = this.getPlayerById(dreamProtected);
      if (dkp && dkp.alive) {
        dkp.alive = false;
        dkp.deathByPoison = true;
        dkp.deathDay = this.day;
        dkp.deathReason = '被摄梦人双摄';
        res.deaths.push({ playerId:dreamProtected, display:'被摄梦人双摄死亡' });
        this.history.push({ day:this.day, action:'dream_double_kill', playerId:dreamProtected });
        dreamDoubleKill = true;
        dreamProtected = null;
      }
    }

    // 摄梦人梦游对象免疫狼刀
    if (actualKill !== null && actualKill !== undefined && actualKill === dreamProtected) {
      res.saves.push({ playerId:actualKill, display:'被摄梦人梦游保护，免疫狼刀' });
      actualKill = null;
    }

    // 混血儿绑定者死亡则混血儿也死
    var bloodMix = this.nightActions.bloodMix;
    if (bloodMix !== undefined && bloodMix !== null) {
      var bmp = this.getPlayerById(bloodMix);
      if (bmp && !bmp.alive && bmp.deathDay === this.day) {
        var bmSelf = this.getAliveRole('blood_mix')[0];
        if (bmSelf) {
          bmSelf.alive = false;
          bmSelf.deathDay = this.day;
          bmSelf.deathReason = '殉情（混血儿）';
          res.deaths.push({ playerId:bmSelf.id, display:'混血儿殉情' });
          this.history.push({ day:this.day, action:'blood_mix_death', playerId:bmSelf.id });
        }
      }
    }

    // 机械守卫守护逻辑
    if (mguarded !== null && mguarded !== undefined && actualKill === mguarded) {
      res.saves.push({ playerId:actualKill, display:'被机械守卫守护，免疫狼刀' });
      actualKill = null;
    }
    if (mguarded !== null && mguarded !== undefined) {
      if (poison === mguarded) {
        var witch = this.getAliveRole('witch')[0];
        if (witch) {
          witch.alive = false;
          witch.deathByPoison = true;
          witch.deathDay = this.day;
          witch.deathReason = '毒了被机械守卫守护的目标，被弹死';
          res.deaths.push({ playerId:witch.id, display:'机械守卫弹死女巫' });
          this.history.push({ day:this.day, action:'night_kill', playerId:witch.id });
        }
        poison = null;
        res.saves.push({ playerId:mguarded, display:'被机械守卫守护，女巫毒无效，女巫被弹死' });
      }
      if (mpoison === mguarded) {
        var mwitchP = this.getMechanistPlayer();
        if (mwitchP && mwitchP.alive) {
          mwitchP.alive = false;
          mwitchP.deathByPoison = true;
          mwitchP.deathDay = this.day;
          mwitchP.deathReason = '毒了被机械守卫守护的目标，被弹死';
          res.deaths.push({ playerId:mwitchP.id, display:'机械守卫弹死机械女巫' });
          this.history.push({ day:this.day, action:'night_kill', playerId:mwitchP.id });
        }
        mpoison = null;
        res.saves.push({ playerId:mguarded, display:'被机械守卫守护，机械女巫毒无效，机械女巫被弹死' });
      }
    }

    var milkThrough = (actualKill !== null && actualKill !== undefined && actualKill === guarded && antidote);
    if (milkThrough) {
      var kp = this.getPlayerById(actualKill);
      if (kp) {
        kp.alive = false;
        kp.deathDay = this.day;
        kp.deathReason = '同守同救（奶穿）';
        res.deaths.push({ playerId:actualKill, display:'同守同救（奶穿）' });
        this.history.push({ day:this.day, action:'night_kill', playerId:actualKill });
      }
      guarded = null;
      antidote = false;
      actualKill = null;
    }

    var mMilkThrough = (actualKill !== null && actualKill !== undefined && actualKill === mguarded && antidote);
    if (mMilkThrough) {
      var kp2 = this.getPlayerById(actualKill);
      if (kp2) {
        kp2.alive = false;
        kp2.deathDay = this.day;
        kp2.deathReason = '同守同救（机械守卫奶穿）';
        res.deaths.push({ playerId:actualKill, display:'同守同救（机械守卫+女巫奶穿）' });
        this.history.push({ day:this.day, action:'night_kill', playerId:actualKill });
      }
      mguarded = null;
      antidote = false;
      actualKill = null;
    }

    if (!milkThrough && !mMilkThrough && actualKill !== null && actualKill !== undefined && actualKill === guarded) {
      res.saves.push({ playerId:actualKill, display:'被守护，未死' });
      actualKill = null;
    }

    if (!milkThrough && !mMilkThrough && actualKill !== null && actualKill !== undefined && antidote) {
      res.saves.push({ playerId:actualKill, display:'女巫使用解药救下' });
      actualKill = null;
    }

    if (actualKill !== null && actualKill !== undefined) {
      var kp3 = this.getPlayerById(actualKill);
      if (kp3) {
        kp3.alive = false;
        kp3.deathDay = this.day;
        kp3.deathReason = '吃刀';
        res.deaths.push({ playerId:actualKill, display:'被狼人击杀' });
        this.history.push({ day:this.day, action:'night_kill', playerId:actualKill });
      }
    }

    // 双爪狼第二刀（破盾刀）
    if (killed2 !== null && killed2 !== undefined) {
      var k2target = this.getPlayerById(killed2);
      if (k2target && k2target.alive) {
        if (killed2 === dreamProtected) {
          res.saves.push({ playerId:killed2, display:'破盾刀：被摄梦人梦游保护，免疫' });
        } else {
          k2target.alive = false;
          k2target.deathDay = this.day;
          k2target.deathReason = '吃刀（双爪狼破盾刀）';
          res.deaths.push({ playerId:killed2, display:'被双爪狼破盾刀击杀（无视守护/解药）' });
          this.history.push({ day:this.day, action:'night_kill', playerId:killed2 });
        }
      }
    }
    this.nightActions.wolfKill2 = null;

    // 女巫毒药
    if (poison !== null && poison !== undefined) {
      if (poison === dreamProtected) {
        res.saves.push({ playerId:poison, display:'被摄梦人梦游保护，免疫毒药' });
        poison = null;
      }
      if (poison !== null && poison !== undefined) {
        var pp = this.getPlayerById(poison);
        if (pp && pp.alive) {
          pp.alive = false;
          pp.deathByPoison = true;
          pp.deathDay = this.day;
          pp.deathReason = '吃毒';
          res.deaths.push({ playerId:poison, display:'被女巫毒杀' });
          this.history.push({ day:this.day, action:'night_poison', playerId:poison });
        }
      }
    }

    // 机械女巫毒药
    if (mpoison !== null && mpoison !== undefined) {
      if (mpoison === dreamProtected) {
        res.saves.push({ playerId:mpoison, display:'被摄梦人梦游保护，免疫机械女巫毒药' });
        mpoison = null;
      }
      if (mpoison !== null && mpoison !== undefined) {
        var mpp = this.getPlayerById(mpoison);
        if (mpp && mpp.alive) {
          mpp.alive = false;
          mpp.deathByPoison = true;
          mpp.deathDay = this.day;
          mpp.deathReason = '吃毒（机械女巫）';
          res.deaths.push({ playerId:mpoison, display:'被机械女巫毒杀' });
          this.history.push({ day:this.day, action:'night_poison', playerId:mpoison });
        }
      }
    }

    // 摄梦人殉情
    var dwSelf = this.players.filter(function(p){ return p.role === 'dreamweaver'; })[0];
    if (dwSelf && !dwSelf.alive && dwSelf.deathDay === this.day) {
      var dwTargetId = this.currentDreamweaverTarget;
      if (dwTargetId !== null && dwTargetId !== undefined) {
        var dwTargetP = this.getPlayerById(dwTargetId);
        if (dwTargetP && dwTargetP.alive) {
          dwTargetP.alive = false;
          dwTargetP.deathByPoison = true;
          dwTargetP.deathDay = this.day;
          dwTargetP.deathReason = '跟随摄梦人殉情';
          res.deaths.push({ playerId:dwTargetId, display:'跟随摄梦人殉情' });
          this.history.push({ day:this.day, action:'dreamweaver_follow_death', playerId:dwTargetId });
        }
      }
    }
    this.lastDreamweaverTarget = this.currentDreamweaverTarget;
    this.currentDreamweaverTarget = null;

    // 奇迹商人目标被杀/被毒，技能失效
    if (this.merchantTarget !== null) {
      var mt = this.getPlayerById(this.merchantTarget);
      if (mt && !mt.alive) {
        mt.hasSkill = false;
      }
    }

    return res;
  }

  // ---- 白天投票放逐 ----
  judgeEliminate(targetId, voters) {
    var p = this.getPlayerById(targetId);
    if (!p) return { eliminated:null };

    this.pufferfishVoters = voters || [];

    var res = { eliminated:targetId, idiotRevealed:false, whiteCatExtra:false, wolfKingShot:false, pufferfishKill:false, pufferfishTargets:[], pufferfishPossible:false, pufferfishPending:false };

    // 先检查河豚技能是否可用（在杀死目标之前检查，因为河豚发动时目标应该仍存活用于胜负判定）
    var isPufferfish = (p.role === 'pufferfish') ||
      (p.role === 'hidden_wolf' && this.hiddenWolfLearned !== null &&
       this.getPlayerById(this.hiddenWolfLearned) &&
       this.getPlayerById(this.hiddenWolfLearned).role === 'pufferfish');
    if (isPufferfish && !p.deathByPoison && this.pufferfishVoters.length > 0) {
      res.pufferfishPossible = true;
      res.pufferfishPending = true;
      // 暂缓击杀：记录死亡信息但不设alive=false
      // 这样河豚发动技能时，如果隐狼是最后一狼，checkWin仍能正确识别狼阵营
      p.deathDay = this.day;
      p.deathReason = '被公投';
      this.history.push({ day:this.day, action:'vote_out_pending', playerId:targetId });
      // 狼王/猎人技能仍需检查（死亡暂缓，但技能标记不变）
      if (p.role === 'wolf_king' && !p.deathByPoison) {
        res.wolfKingShot = true;
      }
      var isHunter = (p.role === 'hunter') ||
        (p.role === 'hidden_wolf' && this.hiddenWolfLearned !== null &&
         this.getPlayerById(this.hiddenWolfLearned) &&
         this.getPlayerById(this.hiddenWolfLearned).role === 'hunter');
      if (isHunter && !p.deathByPoison) {
        res.hunterShot = true;
      }
      if (p.role === 'mechanist' && this.mechanistRole === 'mechanist_hunter' && this.mechanistLearned === p.id && !p.deathByPoison && !this.mechanistHunterShotUsed) {
        res.hunterShot = true;
        res.isMechanistHunter = true;
      }
      return res;
    }

    // 非河豚情况：正常杀死目标
    p.alive = false;
    p.deathDay = this.day;
    p.deathReason = '被公投';
    this.history.push({ day:this.day, action:'vote_out', playerId:targetId });

    // 白神翻牌免死
    if (p.role === 'idiot' && !p.deathByPoison) {
      p.alive = true;
      p.idiotRevealed = true;
      res.idiotRevealed = true;
      return res;
    }

    // 白猫多活一天（仅剩最后狼牌时彻底丧失翻牌能力；白猫转化后最后带刀时失去翻牌技能）
    if (p.role === 'white_cat' && !p.deathByPoison && !this.whiteCatLostAbility) {
      p.alive = true;
      p.whiteCatDead = true;
      res.whiteCatExtra = true;
      this.whiteCatExtraDay = { playerId:p.id, day:this.day };
      return res;
    }

    // 狼王被放逐可以开枪
    if (p.role === 'wolf_king' && !p.deathByPoison) {
      res.wolfKingShot = true;
    }

    // 猎人被放逐可以开枪
    // 隐狼学了猎人技能也能开枪
    var isHunter2 = (p.role === 'hunter') ||
      (p.role === 'hidden_wolf' && this.hiddenWolfLearned !== null &&
       this.getPlayerById(this.hiddenWolfLearned) &&
       this.getPlayerById(this.hiddenWolfLearned).role === 'hunter');
    if (isHunter2 && !p.deathByPoison) {
      res.hunterShot = true;
    }

    // 机械猎人被放逐可以开枪
    if (p.role === 'mechanist' && this.mechanistRole === 'mechanist_hunter' && this.mechanistLearned === p.id && !p.deathByPoison && !this.mechanistHunterShotUsed) {
      res.hunterShot = true;
      res.isMechanistHunter = true;
    }

    return res;
  }

  // ---- 确认暂缓的击杀（河豚选择后调用） ----
  confirmElimination(targetId) {
    var p = this.getPlayerById(targetId);
    if (!p) return;
    p.alive = false;
    // deathDay, deathReason 已在 judgeEliminate 中设置
  }

  // ---- 河豚技能发动（玩家主动选择后调用） ----
  executePufferfishKill(targetId) {
    var p = this.getPlayerById(targetId);
    if (!p) return { success: false };
    var targets = [];
    for (var i = 0; i < this.pufferfishVoters.length; i++) {
      var v = this.getPlayerById(this.pufferfishVoters[i]);
      if (v && v.alive && v.id !== targetId) {
        v.alive = false;
        v.deathDay = this.day;
        v.deathReason = '被河豚带走';
        targets.push(v.id);
        this.history.push({ day: this.day, action: 'pufferfish_kill', playerId: v.id });
      }
    }
    return { success: true, targets: targets };
  }

  // ---- 猎人开枪 ----
  hunterShoot(targetId) {
    var t = this.getPlayerById(targetId);
    if (t) {
      t.alive = false;
      t.deathDay = this.day;
      t.deathReason = '吃枪子（猎人）';
      this.history.push({ day:this.day, action:'hunter_shoot', playerId:targetId });
    }
    var hunter = null;
    for(var i=0;i<this.players.length;i++){
      if(this.players[i].role==='hunter' && !this.players[i].alive && this.players[i].deathDay===this.day){
        hunter = this.players[i]; break;
      }
    }
    var hunterHasWill = false;
    if(hunter){
      hunterHasWill = (this.day === 1) || (hunter.deathByVote === true);
    }
    return { success:true, targetName:t?t.name:'?', hunterHasWill: hunterHasWill };
  }

  // ---- 狼王开枪 ----
  wolfKingShoot(targetId) {
    var t = this.getPlayerById(targetId);
    if (t) {
      t.alive = false;
      t.deathDay = this.day;
      t.deathReason = '吃枪子（狼王）';
      this.history.push({ day:this.day, action:'wolf_king_shoot', playerId:targetId });
    }
    return { success:true, targetName:t?t.name:'?' };
  }

  // ---- 骑士决斗 ----
  knightDuel(targetId) {
    var knight = this.getAliveRole('knight')[0];
    var t = this.getPlayerById(targetId);
    if (!knight || !t) return { success:false, reason:'骑士或目标不存在' };
    var isWolf = this.isWolfTeam(t);
    if (isWolf) {
      t.alive = false;
      t.deathDay = this.day;
      t.deathReason = '决斗出局';
      this.history.push({ day:this.day, action:'knight_duel_win', playerId:targetId, knightId:knight.id });
    } else {
      knight.alive = false;
      knight.deathDay = this.day;
      knight.deathReason = '决斗出局';
      this.history.push({ day:this.day, action:'knight_duel_lose', playerId:knight.id, targetId:targetId });
    }
    return { success:true, win:isWolf, targetName:t.name, targetRole:this.getRoleName(t.role), targetRoleId:t.role, knightName:knight.name };
  }

  // ---- 胜负判定 ----
  checkWin() {
    var wolves = 0, gods = 0, villagers = 0, total = 0, bloodMixAlive = 0;
    var winCond = 'standard';
    for(var b=0;b<BOARDS.length;b++){
      if(BOARDS[b].id === this.boardId){ winCond = BOARDS[b].winCondition || 'standard'; break; }
    }
    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      if (!p.alive) continue;
      total++;
      // 机械狼无论学了什么，在胜负判定中始终属于狼阵营（不影响查验显示）
      if (p.role === 'mechanist') {
        wolves++;
        continue;
      }
      var tm = this.getTeam(p);
      if (tm === 'wolf') wolves++;
      else if (tm === 'god'){ gods++; if(p.role==='blood_mix') bloodMixAlive++; }
      else villagers++;
    }
    if (wolves === 0) return { winner:'good', reason:'所有狼人已出局' };
    if (winCond === 'slaughter_edge') {
      if (gods === 0) return { winner:'wolf', reason:'屠神胜利，所有神职出局' };
      if (villagers === 0) return { winner:'wolf', reason:'屠民胜利，所有平民出局' };
    }
    // 风声谍影板子：没有平民，屠神=屠边
    if (this.boardId === 'fsdy' && gods === 0) {
      return { winner:'wolf', reason:'屠神胜利，所有神职出局' };
    }
    var goodGuys = total - wolves - bloodMixAlive;
    // 风声谍影板子：绑票只算石像鬼人数≥存活好人
    if (this.boardId === 'fsdy') {
      var gargoyleCount = 0;
      for (var gi = 0; gi < this.players.length; gi++) {
        if (this.players[gi].alive && this.players[gi].role === 'gargoyle') gargoyleCount++;
      }
      if (gargoyleCount >= goodGuys) {
        return { winner:'wolf', reason:'石像鬼绑票获胜' };
      }
    } else if (wolves >= goodGuys) {
      var msg = '狼人阵营绑票获胜';
      if(this._lastEliminatedName){ msg = this._lastEliminatedName + '出局，' + msg; }
      return { winner:'wolf', reason: msg };
    }
    return null;
  }
}

// ============================================================
var game = null;
