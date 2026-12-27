const pptxgen = require('/tmp/brightbot-ppt-deps/node_modules/pptxgenjs');
const path = require('path');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'BrightWeb Dev Team';
pptx.subject = 'BrightBot 15分钟项目分享';
pptx.title = '大猫的 AI 聚合工作台 BrightBot';
pptx.company = 'BrightWeb Dev Team';
pptx.lang = 'zh-CN';
pptx.theme = {
  headFontFace: 'Arial',
  bodyFontFace: 'Arial',
  lang: 'zh-CN',
};
pptx.defineSlideMaster({
  title: 'BRIGHTBOT',
  background: { color: 'F5F7F9' },
  objects: [
    { line: { x: 0.45, y: 7.15, w: 12.45, h: 0, line: { color: 'DDE3E8', width: 0.7 } } },
    { text: { text: 'BrightBot · BrightWeb Dev Team', options: { x: 0.55, y: 7.18, w: 4.3, h: 0.2, fontFace: 'Arial', fontSize: 7.5, color: '7A8590', margin: 0 } } },
    { text: { text: 'blog.brightweb.top', options: { x: 10.1, y: 7.18, w: 2.65, h: 0.2, fontFace: 'Arial', fontSize: 7.5, color: '278FC4', align: 'right', margin: 0 } } },
  ],
  slideNumber: { x: 12.85, y: 7.16, color: '7A8590', fontSize: 7.5 },
});

const C = {
  ink: '202832', muted: '697681', blue: '278FC4', cyan: '55B7D9', pale: 'E9F5FA',
  line: 'DDE3E8', white: 'FFFFFF', dark: '101820', green: '1FA76D', amber: 'CF8D24', red: 'D95757',
};
const logo = path.resolve('public/brightbot-star.jpg');
const loginShot = '/tmp/brightbot-headless.png';
const desktopShot = '/tmp/brightbot-vnc-unified.png';

function addTitle(slide, kicker, title, subtitle) {
  slide.addText(kicker, { x: 0.62, y: 0.42, w: 3.2, h: 0.22, fontSize: 8.5, bold: true, color: C.blue, charSpacing: 1.4, margin: 0 });
  slide.addText(title, { x: 0.62, y: 0.72, w: 11.9, h: 0.55, fontSize: 27, bold: true, color: C.ink, margin: 0, breakLine: false, fit: 'shrink' });
  if (subtitle) slide.addText(subtitle, { x: 0.64, y: 1.35, w: 11.4, h: 0.34, fontSize: 11, color: C.muted, margin: 0, fit: 'shrink' });
}
function pill(slide, text, x, y, w, color = C.blue) {
  slide.addShape(pptx.ShapeType.roundRect, { x, y, w, h: 0.34, rectRadius: 0.06, fill: { color: 'FFFFFF', transparency: 4 }, line: { color, transparency: 55, width: 0.8 } });
  slide.addText(text, { x: x + 0.08, y: y + 0.085, w: w - 0.16, h: 0.12, fontSize: 8.2, bold: true, color, align: 'center', margin: 0, fit: 'shrink' });
}
function card(slide, x, y, w, h, title, body, accent = C.blue, icon = '') {
  slide.addShape(pptx.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.06, fill: { color: C.white }, line: { color: C.line, width: 0.8 }, shadow: { type: 'outer', color: '9AA7B2', blur: 2, angle: 45, distance: 1, opacity: 0.12 } });
  slide.addShape(pptx.ShapeType.rect, { x, y, w: 0.07, h, fill: { color: accent }, line: { color: accent } });
  if (icon) slide.addText(icon, { x: x + 0.22, y: y + 0.22, w: 0.38, h: 0.38, fontSize: 19, color: accent, margin: 0, align: 'center' });
  slide.addText(title, { x: x + (icon ? 0.72 : 0.24), y: y + 0.22, w: w - (icon ? 0.94 : 0.48), h: 0.28, fontSize: 13, bold: true, color: C.ink, margin: 0, fit: 'shrink' });
  slide.addText(body, { x: x + 0.24, y: y + 0.7, w: w - 0.48, h: h - 0.88, fontSize: 9.5, color: C.muted, margin: 0, valign: 'top', breakLine: false, fit: 'shrink', paraSpaceAfterPt: 5 });
}
function notes(slide, text) { slide.addNotes(text.split('\n').map(t => ({ text: t }))); }

// 1 Cover
{
  const s = pptx.addSlide();
  s.background = { color: C.dark };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 7.5, fill: { color: C.dark }, line: { color: C.dark } });
  s.addShape(pptx.ShapeType.arc, { x: 5.8, y: -1.4, w: 8.5, h: 8.5, adjustPoint: 0.34, rotate: 22, fill: { color: C.dark, transparency: 100 }, line: { color: 'F0A43C', transparency: 8, width: 3.2 } });
  s.addShape(pptx.ShapeType.arc, { x: 6.2, y: -1.05, w: 7.6, h: 7.6, rotate: 22, fill: { color: C.dark, transparency: 100 }, line: { color: 'F7D28E', transparency: 42, width: 1.2 } });
  s.addImage({ path: logo, x: 0.75, y: 0.72, w: 0.7, h: 0.7, rounding: true });
  s.addText('BRIGHTBOT', { x: 1.62, y: 0.9, w: 2.5, h: 0.24, fontSize: 11, bold: true, color: 'FFFFFF', charSpacing: 2.1, margin: 0 });
  s.addText('大猫的 AI\n聚合工作台', { x: 0.78, y: 2.0, w: 7.8, h: 1.45, fontSize: 37, bold: true, color: C.white, margin: 0, breakLine: false, fit: 'shrink' });
  s.addText('把模型、机器人、Skills 与真实设备连接到同一个 Web 控制台', { x: 0.82, y: 3.7, w: 7.7, h: 0.42, fontSize: 14, color: 'C9D4DC', margin: 0, fit: 'shrink' });
  pill(s, '15 分钟项目分享', 0.82, 4.5, 1.65, C.cyan);
  pill(s, '开源项目', 2.62, 4.5, 1.15, C.green);
  s.addText('大猫 · BrightWeb Dev Team', { x: 0.82, y: 6.25, w: 4.5, h: 0.3, fontSize: 11, color: 'FFFFFF', margin: 0 });
  s.addText('github.com/BrightWeb-Dev-Team/BrightBot', { x: 0.82, y: 6.65, w: 5.8, h: 0.24, fontSize: 9, color: C.cyan, margin: 0 });
  notes(s, '0:00–1:00 开场\n大家好，我是大猫。今天分享我最近开发的开源项目 BrightBot。\n它把模型对话、机器人、Skills、网页终端、设备控制、远程桌面和多节点管理整合到一个控制台。');
}

// 2 Problem
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'WHY', '问题不是缺少 AI，而是工具彼此割裂', '一个任务常常要跨越模型网页、机器人后台、终端与远程桌面。');
  card(s, 0.7, 2.05, 3.72, 3.65, '入口分散', '模型、机器人、终端和远程桌面各有入口。\n\n完成一个任务时，需要不断切换页面、账号和工具。', C.red, '01');
  card(s, 4.8, 2.05, 3.72, 3.65, '上下文断裂', '模型知道目标，却不知道操作哪台设备。\n\n终端能够执行，却不了解之前的对话与工作流。', C.amber, '02');
  card(s, 8.9, 2.05, 3.72, 3.65, '多设备复杂', 'Mac、Linux 服务器和多个机器人实例需要分别配置与维护。\n\n设备越多，管理成本越高。', C.blue, '03');
  notes(s, '1:00–3:00 为什么开发 BrightBot\n现在并不缺模型，真正的问题是入口分散、上下文不连贯和多设备管理复杂。\nBrightBot 的目标是让用户选中设备后，直接通过网页或机器人把任务交给 Agent。');
}

// 3 Positioning
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'PRODUCT', '一个入口，连接 AI 与真实设备', 'BrightBot 不是新的聊天页面，而是任务进入、执行与反馈的统一工作空间。');
  s.addShape(pptx.ShapeType.roundRect, { x: 4.7, y: 2.15, w: 3.95, h: 2.35, rectRadius: 0.08, fill: { color: C.dark }, line: { color: C.dark } });
  s.addImage({ path: logo, x: 5.08, y: 2.58, w: 0.82, h: 0.82 });
  s.addText('BrightBot', { x: 6.12, y: 2.63, w: 1.9, h: 0.34, fontSize: 21, bold: true, color: C.white, margin: 0 });
  s.addText('统一认证 · 任务调度 · 状态与日志', { x: 5.08, y: 3.55, w: 3.15, h: 0.28, fontSize: 9.5, color: 'C9D4DC', align: 'center', margin: 0 });
  const nodes = [
    ['模型服务', 0.75, 2.0, C.blue], ['QQ / 微信 / 飞书', 0.75, 4.65, C.green],
    ['Mac', 9.65, 2.0, C.amber], ['Linux 节点', 9.65, 4.65, C.cyan],
  ];
  nodes.forEach(([t,x,y,c]) => { s.addShape(pptx.ShapeType.roundRect, { x, y, w: 2.75, h: 0.95, rectRadius: 0.06, fill: { color: C.white }, line: { color: c, width: 1.2 } }); s.addText(t, { x:x+0.18,y:y+0.32,w:2.39,h:0.23,fontSize:12,bold:true,color:C.ink,align:'center',margin:0 }); });
  [[3.5,2.48,4.7,2.82],[3.5,5.12,4.7,3.86],[8.65,2.82,9.65,2.48],[8.65,3.86,9.65,5.12]].forEach(([x1,y1,x2,y2]) => s.addShape(pptx.ShapeType.line,{x:x1,y:y1,w:x2-x1,h:y2-y1,line:{color:C.blue,width:1.4,beginArrowType:'none',endArrowType:'triangle'}}));
  notes(s, '3:00 左右 产品定位\n用户从网页或消息平台发起任务。BrightBot 统一模型、Skills 和设备上下文，再把任务发送到选定节点。\n它建立的是从请求到执行再到反馈的闭环。');
}

// 4 Capabilities
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'CAPABILITIES', '六项核心能力', '同一套账号、设备选择器和任务上下文贯穿全部功能。');
  const items = [
    ['AI 对话','OpenAI 兼容模型服务，支持 Agent 调用工具。',C.blue,'AI'],
    ['多平台机器人','QQ、微信、飞书共用模型与工作流。',C.green,'BOT'],
    ['Skills','将重复任务沉淀为 Markdown 工作手册。',C.amber,'SK'],
    ['网页终端','保留工作目录、命令历史与执行输出。',C.cyan,'>_'],
    ['远程桌面','noVNC、键鼠、剪贴板与一次性票据。',C.red,'VNC'],
    ['多节点管理','一台主控切换管理多台 Mac 与 Linux。',C.blue,'NODE'],
  ];
  items.forEach((it,i)=>{ const x=0.65+(i%3)*4.22, y=1.92+Math.floor(i/3)*2.25; card(s,x,y,3.82,1.78,it[0],it[1],it[2],it[3]); });
  notes(s, '3:00–6:30 核心功能\n依次介绍 AI 对话、多平台机器人、Skills、网页终端、远程桌面和多节点管理。\n强调它们不是六个独立工具，而是共享同一套认证、设备上下文与任务流程。');
}

// 5 Loop
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'WORKFLOW', '从一句话到任务结果', '任务入口可以是网页，也可以是 QQ、微信或飞书。');
  const steps=[['1','消息 / 网页请求','自然语言描述目标'],['2','Agent 理解任务','识别设备与上下文'],['3','选择 Skill','确定执行步骤'],['4','调用设备能力','终端、控制或 VNC'],['5','返回结果','日志、截图与总结']];
  steps.forEach((a,i)=>{const x=.55+i*2.55; s.addShape(pptx.ShapeType.ellipse,{x:x+0.72,y:2.28,w:.72,h:.72,fill:{color:i===4?C.green:C.blue},line:{color:i===4?C.green:C.blue}});s.addText(a[0],{x:x+.72,y:2.48,w:.72,h:.16,fontSize:12,bold:true,color:C.white,align:'center',margin:0});s.addText(a[1],{x,y:3.32,w:2.15,h:.3,fontSize:12,bold:true,color:C.ink,align:'center',margin:0,fit:'shrink'});s.addText(a[2],{x,y:3.82,w:2.15,h:.5,fontSize:9,color:C.muted,align:'center',margin:0,fit:'shrink'});if(i<4)s.addShape(pptx.ShapeType.line,{x:x+1.58,y:2.64,w:.95,h:0,line:{color:C.line,width:2,endArrowType:'triangle'}});});
  s.addShape(pptx.ShapeType.roundRect,{x:1.2,y:5.15,w:10.9,h:.82,rectRadius:.05,fill:{color:C.pale},line:{color:'B9DCEA',width:.8}});
  s.addText('“检查当前服务器磁盘空间，并告诉我是否需要清理。”',{x:1.55,y:5.43,w:10.2,h:.24,fontSize:13,bold:true,color:C.blue,align:'center',margin:0});
  notes(s, '6:30 前 工作闭环\n用“检查当前服务器磁盘空间”作为例子。\nAgent 识别当前设备，选择合适的执行方式，运行命令，并把原始结果整理为自然语言。');
}

// 6 Architecture
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'ARCHITECTURE', '主控 + 主动连接节点', '节点通过出站请求连接主控，通常不需要开放新的入站控制端口。');
  s.addShape(pptx.ShapeType.roundRect,{x:.75,y:2.0,w:3.2,h:3.65,rectRadius:.06,fill:{color:C.white},line:{color:C.blue,width:1.2}});
  s.addText('BrightBot 主控',{x:1.05,y:2.32,w:2.6,h:.35,fontSize:17,bold:true,color:C.ink,align:'center',margin:0});
  ['Web 控制台与认证','模型 / 机器人配置','Skills 与定时任务','节点调度与日志','VNC WebSocket 代理'].forEach((t,i)=>s.addText('• '+t,{x:1.1,y:2.95+i*.48,w:2.5,h:.25,fontSize:10,color:C.muted,margin:0}));
  s.addShape(pptx.ShapeType.line,{x:4.05,y:3.82,w:1.35,h:0,line:{color:C.blue,width:2,endArrowType:'triangle'}});
  s.addText('HTTPS / WSS',{x:4.15,y:3.4,w:1.15,h:.2,fontSize:8,color:C.blue,align:'center',margin:0});
  s.addShape(pptx.ShapeType.roundRect,{x:5.5,y:2.0,w:2.4,h:3.65,rectRadius:.06,fill:{color:C.dark},line:{color:C.dark}});
  s.addText('节点客户端',{x:5.82,y:2.38,w:1.75,h:.32,fontSize:17,bold:true,color:C.white,align:'center',margin:0});
  ['状态上报','任务执行','终端会话','VNC 隧道'].forEach((t,i)=>s.addText(t,{x:5.9,y:3.0+i*.5,w:1.6,h:.25,fontSize:10,color:'CDD7DE',align:'center',margin:0}));
  s.addShape(pptx.ShapeType.line,{x:7.92,y:3.82,w:1.35,h:0,line:{color:C.blue,width:2,endArrowType:'triangle'}});
  [['macOS',9.45,2.05,C.amber],['Linux 图形节点',9.45,3.42,C.green],['Linux 纯终端',9.45,4.79,C.cyan]].forEach(([t,x,y,c])=>{s.addShape(pptx.ShapeType.roundRect,{x,y,w:2.9,h:.88,rectRadius:.05,fill:{color:C.white},line:{color:c,width:1.1}});s.addText(t,{x:x+.18,y:y+.3,w:2.54,h:.22,fontSize:11.5,bold:true,color:C.ink,align:'center',margin:0});});
  notes(s, '6:30–9:00 技术架构\n主控负责认证、配置、调度、日志和 WebSocket 代理。\n节点负责状态上报、命令执行和本机能力。节点主动连接主控，所以节点通常无需开放控制端口。');
}

// 7 Remote desktop
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'REMOTE DESKTOP', '浏览器中的跨节点远程桌面', '复用 BrightBot 登录状态和设备选择器，不直接暴露 VNC 端口。');
  s.addImage({ path: desktopShot, x: 0.68, y: 1.82, w: 7.15, h: 4.48 });
  s.addShape(pptx.ShapeType.roundRect,{x:8.25,y:1.85,w:4.35,h:4.42,rectRadius:.06,fill:{color:C.white},line:{color:C.line,width:.8}});
  const lines=['浏览器 noVNC','BrightBot 主控','远程节点客户端','127.0.0.1:5900'];
  lines.forEach((t,i)=>{const y=2.15+i*.96;s.addShape(pptx.ShapeType.roundRect,{x:8.72,y,w:3.4,h:.58,rectRadius:.04,fill:{color:i===0?C.pale:i===3?'EAF7F1':'F5F7F9'},line:{color:i===0?C.blue:i===3?C.green:C.line,width:.8}});s.addText(t,{x:8.9,y:y+.19,w:3.04,h:.18,fontSize:10.5,bold:true,color:C.ink,align:'center',margin:0});if(i<3)s.addShape(pptx.ShapeType.line,{x:10.42,y:y+.6,w:0,h:.34,line:{color:C.blue,width:1.4,endArrowType:'triangle'}});});
  s.addText('VNC 仅监听本机；外部流量通过登录认证与一次性票据。',{x:8.62,y:5.62,w:3.62,h:.4,fontSize:9,color:C.muted,align:'center',margin:0,fit:'shrink'});
  notes(s, '介绍远程桌面链路：浏览器 noVNC → BrightBot 主控 → 节点客户端 → 节点本机 VNC。\nVNC 默认监听 127.0.0.1，浏览器使用短期一次性票据。');
}

// 8 Security
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'SECURITY', '远程控制首先是安全问题', '减少公网暴露、缩短凭据生命周期，并把配置留在本机。');
  const sec=[['随机共享令牌','主控与节点使用高强度令牌认证。'],['本地 VNC','默认只连接 127.0.0.1:5900。'],['一次性票据','浏览器 VNC 连接使用短期凭证。'],['HTTPS','公网部署统一通过 TLS 反向代理。'],['登录白名单','BrightWeb OIDC 限制允许登录的用户。'],['敏感数据隔离','.env、data 与密钥不会提交到 Git。']];
  sec.forEach((a,i)=>{const x=.72+(i%2)*6.1,y=1.92+Math.floor(i/2)*1.48;card(s,x,y,5.72,1.12,a[0],a[1],i%2?C.green:C.blue,String(i+1).padStart(2,'0'));});
  notes(s, '9:00–10:30 安全设计\n逐项说明共享令牌、本地 VNC、一次性票据、HTTPS、登录白名单和敏感数据隔离。\n同时说明未来仍需完善权限分级、审批和审计。');
}

// 9 Demo
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'LIVE DEMO', '现场演示：一次完整任务', '建议控制在 3 分钟，出现网络问题时按右侧截图和流程讲解。');
  s.addImage({ path: loginShot, x: 0.68, y: 1.83, w: 6.65, h: 4.18 });
  const demo=[['01','选择目标设备'],['02','向 Agent 提出任务'],['03','查看终端执行结果'],['04','切换到另一台节点'],['05','按需进入远程桌面'],['06','展示机器人入口']];
  demo.forEach((a,i)=>{const y=1.75+i*.75;s.addShape(pptx.ShapeType.ellipse,{x:7.75,y:y+.03,w:.42,h:.42,fill:{color:i===5?C.green:C.blue},line:{color:i===5?C.green:C.blue}});s.addText(a[0],{x:7.75,y:y+.16,w:.42,h:.11,fontSize:7,bold:true,color:C.white,align:'center',margin:0});s.addText(a[1],{x:8.38,y,w:3.8,h:.33,fontSize:12,bold:true,color:C.ink,margin:0});if(i<5)s.addShape(pptx.ShapeType.line,{x:7.96,y:y+.47,w:0,h:.26,line:{color:C.line,width:1.2}});});
  notes(s, '10:30–13:30 现场演示\n1. 查看设备列表。2. 输入“检查当前设备磁盘空间”。3. 打开网页终端。4. 切换 Linux 节点。5. 展示远程桌面。6. 说明同样任务可从机器人发起。');
}

// 10 Model integration
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'MODEL', '模型服务：兼容接口，而非绑定厂商', '通过 OpenAI Chat Completions 兼容格式接入不同模型服务。');
  card(s,.72,1.92,3.75,3.82,'统一配置','在控制台填写 Base URL、API Key 和模型 ID。\n\n无需修改前端或服务端源码。',C.blue,'01');
  card(s,4.8,1.92,3.75,3.82,'连接测试','保存前即可测试模型端点，快速发现地址、密钥或模型名称问题。',C.green,'02');
  card(s,8.88,1.92,3.75,3.82,'Agent 工具调用','模型负责理解任务；BrightBot 负责提供 Skills、设备状态和执行能力。',C.amber,'03');
  notes(s,'模型层保持开放。BrightBot 不限定具体厂商，只要服务兼容常见的 OpenAI 请求格式即可接入。');
}

// 11 Bot channels
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'CHANNELS', '一个 Agent，多个消息入口', 'QQ、微信和飞书共用模型、Skills 与设备能力。');
  const channels=[['QQ','官方 WebSocket Gateway','私聊、群聊 @、频道消息',C.blue],['微信','iLink 扫码接入','个人微信消息进入 Agent',C.green],['飞书','扫码授权 + 长连接','私聊与群聊 @ 消息',C.cyan]];
  channels.forEach((a,i)=>{const x=.72+i*4.18;card(s,x,2.0,3.75,3.7,a[0],a[1]+'\n\n'+a[2]+'\n\n统一进入 BrightBot 的任务处理流程。',a[3],a[0]);});
  notes(s,'机器人渠道不是三套独立业务逻辑。它们只是不同入口，后端共用同一个 Agent 和工具系统。');
}

// 12 QQ
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'QQ BOT', 'QQ：适合社区与即时指令', '通过 QQ 开放平台 Gateway 接收私聊、群聊和频道消息。');
  s.addShape(pptx.ShapeType.roundRect,{x:.75,y:2.0,w:4.1,h:3.8,rectRadius:.06,fill:{color:'161A20'},line:{color:'161A20'}});
  s.addText('Q',{x:1.32,y:2.55,w:1.1,h:1.1,fontSize:48,bold:true,color:C.white,align:'center',margin:0});
  s.addText('QQ Official Bot',{x:1.05,y:3.85,w:3.5,h:.35,fontSize:18,bold:true,color:C.white,align:'center',margin:0});
  s.addText('AppID · AppSecret · OpenID 白名单',{x:1.05,y:4.45,w:3.5,h:.3,fontSize:9.5,color:'C8D1D8',align:'center',margin:0});
  ['官方长连接','控制用户白名单','共享 Agent 上下文','连接状态检测'].forEach((t,i)=>card(s,5.35,1.95+i*1.08,6.85,.82,t,['不需要公网回调地址','只允许指定 OpenID 触发控制','复用模型、Skills 和设备选择','控制台可保存并验证凭据'][i],i%2?C.green:C.blue,String(i+1).padStart(2,'0')));
  notes(s,'QQ 适合社区群聊和快速指令。重点强调白名单，避免任意用户触发设备操作。');
}

// 13 WeChat and Feishu
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'WECHAT & FEISHU', '扫码完成接入，降低配置门槛', '把复杂的应用创建与长连接过程收进控制台。');
  card(s,.72,2.0,5.75,3.75,'微信 iLink','1. 在控制台生成二维码\n2. 使用手机微信扫码确认\n3. 建立消息轮询或长连接\n4. 消息进入 BrightBot Agent\n\n适合个人设备的移动入口。',C.green,'微');
  card(s,6.88,2.0,5.75,3.75,'飞书开放平台','1. 生成授权二维码\n2. 扫码完成应用授权\n3. 保存应用凭据\n4. 使用官方长连接接收消息\n\n适合团队与工作群场景。',C.blue,'飞');
  notes(s,'微信和飞书都采用扫码降低接入门槛。演讲时说明两者适用场景不同：微信偏个人，飞书偏团队。');
}

// 14 Skills
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'SKILLS', '把经验沉淀为 Agent 的工作手册', 'Skills 不是提示词收藏，而是可复用、可选择的执行流程。');
  s.addShape(pptx.ShapeType.roundRect,{x:.72,y:1.95,w:4.3,h:4.25,rectRadius:.06,fill:{color:'17232C'},line:{color:'17232C'}});
  s.addText('SKILL.md',{x:1.12,y:2.35,w:3.5,h:.38,fontSize:19,bold:true,color:C.white,margin:0});
  s.addText('---\nname: deploy-check\ndescription: 部署后检查\ntrigger: 发布、上线、部署\n---\n\n1. 检查服务状态\n2. 检查日志\n3. 执行健康检查',{x:1.12,y:2.95,w:3.45,h:2.6,fontFace:'Courier New',fontSize:10,color:'D8E1E7',margin:0.02,breakLine:false,fit:'shrink'});
  ['自动选择','手动指定','启用 / 停用','Markdown 导入'].forEach((t,i)=>card(s,5.45,1.95+i*1.06,6.7,.8,t,['Agent 根据任务自动匹配','用户明确控制本次使用哪个 Skill','不删除内容即可控制可用范围','从现有文档快速构建工作流'][i],i%2?C.green:C.blue,String(i+1).padStart(2,'0')));
  notes(s,'Skills 把重复经验从对话中抽离出来。可以版本化、分享，也可以明确控制启用范围。');
}

// 15 Terminal
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'WEB TERMINAL', '网页终端：给 AI 结果，也给人原始输出', '保留当前目录和历史记录，适合检查、维护与故障定位。');
  s.addShape(pptx.ShapeType.roundRect,{x:.72,y:1.9,w:8.25,h:4.55,rectRadius:.05,fill:{color:'11161B'},line:{color:'28323B',width:1}});
  s.addShape(pptx.ShapeType.rect,{x:.72,y:1.9,w:8.25,h:.52,fill:{color:'252C33'},line:{color:'252C33'}});
  ['D95757','CF8D24','1FA76D'].forEach((c,i)=>s.addShape(pptx.ShapeType.ellipse,{x:.98+i*.25,y:2.08,w:.12,h:.12,fill:{color:c},line:{color:c}}));
  s.addText('user@server ~/brightbot % df -h',{x:1.05,y:2.75,w:6.8,h:.28,fontFace:'Courier New',fontSize:11,color:'DCE4EA',margin:0});
  s.addText('Filesystem      Size  Used Avail Use% Mounted on\n/dev/vda1        80G   31G   45G  41% /\n\nuser@server ~/brightbot % systemctl status brightbot\n● brightbot.service - BrightBot Console\n   Active: active (running)',{x:1.05,y:3.25,w:6.9,h:2.1,fontFace:'Courier New',fontSize:9.5,color:'AFC0CC',margin:0,breakLine:false,fit:'shrink'});
  card(s,9.38,1.92,3.25,1.25,'保留目录','每次命令结束后记录新的工作目录。',C.blue,'PWD');
  card(s,9.38,3.42,3.25,1.25,'命令历史','使用方向键快速调用此前命令。',C.green,'HIS');
  card(s,9.38,4.92,3.25,1.25,'超时保护','单条命令有时间限制，避免无限占用。',C.amber,'20s');
  notes(s,'网页终端让用户看到原始结果，不必完全依赖模型总结。它也适合现场演示。');
}

// 16 Computer control
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'COMPUTER USE', '把常用系统操作封装为明确动作', '比任意 Shell 更容易审计，也更适合由 Agent 选择调用。');
  const acts=[['截图','获取当前桌面状态',C.blue],['启动应用','按应用名打开程序',C.green],['打开网址','调用系统浏览器',C.cyan],['音量调整','设置设备音量',C.amber],['锁定屏幕','立即锁定当前会话',C.red],['执行命令','完成高级系统操作',C.blue]];
  acts.forEach((a,i)=>{const x=.72+(i%3)*4.14,y=1.95+Math.floor(i/3)*2.05;card(s,x,y,3.72,1.62,a[0],a[1],a[2],String(i+1).padStart(2,'0'));});
  notes(s,'设备控制采用结构化动作。与纯命令相比，更容易约束参数、展示确认界面和记录日志。');
}

// 17 Node lifecycle
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'NODE LIFECYCLE', '节点如何加入 BrightBot', '唯一 ID、共享令牌与主动轮询构成最小接入模型。');
  const steps=[['01','部署同一份代码'],['02','配置主控地址'],['03','设置共享令牌'],['04','填写唯一节点 ID'],['05','启动 node-client'],['06','控制台显示在线']];
  steps.forEach((a,i)=>{const col=i%3,row=Math.floor(i/3),x=.72+col*4.15,y=2.0+row*2.05;card(s,x,y,3.72,1.58,a[1],row===0?['npm install --omit=dev','BRIGHTBOT_MASTER_URL','BRIGHTBOT_CONTROL_TOKEN'][col]:['BRIGHTBOT_NODE_ID','npm run start:node','设备选择器切换'][col],row?C.green:C.blue,a[0]);});
  notes(s,'节点部署非常轻量。只需同一份代码和几个环境变量，每台设备的 ID 必须唯一。');
}

// 18 Polling and jobs
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'JOB DISPATCH', '节点主动轮询，主控分发任务', '把网络边界复杂度留在节点出站连接一侧。');
  const labels=[['节点','POST /api/node/poll'],['主控','返回待执行 jobs'],['节点','执行命令或动作'],['主控','POST /api/node/result']];
  labels.forEach((a,i)=>{const x=.65+i*3.18;s.addShape(pptx.ShapeType.roundRect,{x,y:2.25,w:2.55,h:1.05,rectRadius:.05,fill:{color:i%2?C.dark:C.white},line:{color:i%2?C.dark:C.blue,width:1}});s.addText(a[0],{x:x+.15,y:2.48,w:2.25,h:.24,fontSize:14,bold:true,color:i%2?C.white:C.ink,align:'center',margin:0});s.addText(a[1],{x:x+.12,y:2.88,w:2.31,h:.18,fontSize:8,color:i%2?'C7D2DA':C.muted,align:'center',margin:0,fit:'shrink'});if(i<3)s.addShape(pptx.ShapeType.line,{x:x+2.58,y:2.77,w:.55,h:0,line:{color:C.blue,width:1.5,endArrowType:'triangle'}});});
  s.addShape(pptx.ShapeType.roundRect,{x:1.45,y:4.45,w:10.4,h:1.05,rectRadius:.05,fill:{color:C.pale},line:{color:'BADCEB',width:.8}});
  s.addText('优势：节点无需固定公网 IP · 无需开放控制端口 · 适应 NAT 与云防火墙',{x:1.75,y:4.83,w:9.8,h:.25,fontSize:13,bold:true,color:C.blue,align:'center',margin:0});
  notes(s,'解释节点轮询和结果回传。这个设计牺牲少量实时性，换来更简单的网络部署。');
}

// 19 VNC protocol
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'NOVNC', '使用成熟协议栈，不重新发明远程桌面', '浏览器负责 RFB 解码，BrightBot 只处理认证、选路与隧道。');
  card(s,.72,2.0,3.75,3.65,'noVNC 客户端','官方 RFB 实现\n\nCanvas 渲染\n键盘与鼠标\n剪贴板同步\n编码自动协商',C.blue,'WEB');
  card(s,4.8,2.0,3.75,3.65,'BrightBot 隧道','登录会话\n一次性票据\n设备选择\nWebSocket 转发\nTCP NoDelay',C.green,'WSS');
  card(s,8.88,2.0,3.75,3.65,'本机 VNC 服务','macOS 屏幕共享\nLinux x11vnc\n仅监听本机\n标准 RFB 协议\n无需自定义视频编码',C.amber,'RFB');
  notes(s,'BrightBot 最终回归官方 noVNC 方案。项目不维护自定义视频编码层，只负责安全接入和跨节点转发。');
}

// 20 macOS deployment
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'MACOS', 'macOS：复用系统屏幕共享', '不改变分辨率，不额外安装桌面环境。');
  const list=[['开启屏幕共享','系统设置 → 通用 → 共享'],['运行节点客户端','使用 LaunchAgent 保持在线'],['选择 Mac 节点','在控制台顶部切换设备'],['输入凭据','使用 macOS 屏幕共享账号'],['浏览器控制','noVNC 接管键鼠和剪贴板']];
  list.forEach((a,i)=>{const y=1.82+i*.93;s.addShape(pptx.ShapeType.ellipse,{x:.9,y:y+.04,w:.42,h:.42,fill:{color:i===4?C.green:C.blue},line:{color:i===4?C.green:C.blue}});s.addText(String(i+1),{x:.9,y:y+.17,w:.42,h:.12,fontSize:8,bold:true,color:C.white,align:'center',margin:0});s.addText(a[0],{x:1.55,y,w:3.2,h:.28,fontSize:12.5,bold:true,color:C.ink,margin:0});});
  list.forEach((a,i)=>s.addText(a[1],{x:5.0,y:1.82+i*.93,w:6.6,h:.28,fontSize:10.5,color:C.muted,margin:0,fit:'shrink'}));
  notes(s,'macOS 直接复用系统屏幕共享服务。BrightBot 节点只负责把本机 5900 连接安全地转发到主控。');
}

// 21 Linux graphical desktop
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'LINUX DESKTOP', 'Linux 图形节点：X11 + x11vnc', '项目提供安装脚本和 systemd 模板。');
  s.addShape(pptx.ShapeType.roundRect,{x:.72,y:1.92,w:7.2,h:4.25,rectRadius:.05,fill:{color:'11161B'},line:{color:'28323B'}});
  s.addText('$ sudo npm run vnc:install\n\n安装：x11vnc · Xvfb · Openbox · xterm\n写入：BRIGHTBOT_VNC_* 环境变量\n启动：brightbot-desktop.service\n监听：127.0.0.1:5900',{x:1.12,y:2.45,w:6.4,h:2.7,fontFace:'Courier New',fontSize:13,color:'D5E0E7',margin:0,breakLine:false,fit:'shrink'});
  card(s,8.35,1.95,4.25,1.15,'X11 / Xorg','Wayland 环境需切换会话或连接已有 VNC。',C.amber,'X11');
  card(s,8.35,3.35,4.25,1.15,'随机密码','未指定 VNC 密码时由脚本自动生成。',C.green,'PWD');
  card(s,8.35,4.75,4.25,1.15,'本地监听','不向公网开放 5900。',C.blue,'LOCAL');
  notes(s,'Linux 图形节点采用成熟 x11vnc。Wayland 是常见兼容性问题，需要切换到 Xorg 或使用系统已有的 VNC。');
}

// 22 Linux CLI
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'LINUX CLI', '没有桌面，也能成为完整节点', '纯终端模式不安装 X11、VNC 或图形应用。');
  s.addShape(pptx.ShapeType.roundRect,{x:.72,y:1.95,w:5.2,h:4.2,rectRadius:.05,fill:{color:C.dark},line:{color:C.dark}});
  s.addText('BrightBot CLI Node',{x:1.15,y:2.45,w:4.35,h:.4,fontSize:20,bold:true,color:C.white,align:'center',margin:0});
  s.addText('状态上报\n网页终端\nShell 命令\nAgent 系统操作\n定时任务执行',{x:1.35,y:3.2,w:3.95,h:2.15,fontSize:14,color:'D1DCE3',align:'center',breakLine:false,margin:0,fit:'shrink'});
  card(s,6.38,1.95,6.2,1.1,'适用场景','云服务器、NAS、容器宿主机和无显示器设备。',C.blue,'01');
  card(s,6.38,3.3,6.2,1.1,'资源更少','无需桌面环境，部署与维护成本更低。',C.green,'02');
  card(s,6.38,4.65,6.2,1.1,'统一入口','仍可从网页或机器人发起命令和 Agent 任务。',C.amber,'03');
  notes(s,'纯终端模式是服务器最常见的部署方式。即使没有远程桌面，其他节点能力仍然可用。');
}

// 23 OIDC
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'AUTH', 'BrightWeb OIDC + 本机管理员', '统一认证用于日常访问，本机账号用于独立部署和故障兜底。');
  card(s,.72,2.0,5.75,3.65,'BrightWeb OpenID Connect','Issuer 与 JWKS 校验\nClient ID / Secret\nHTTPS 回调地址\n邮箱、用户名或 sub 白名单\n\n适合公开域名和团队账号。',C.blue,'OIDC');
  card(s,6.88,2.0,5.75,3.65,'本机管理员','首次启动创建\n密码使用 scrypt 派生保存\n不依赖外部认证服务\n\n适合本机部署、内网环境和应急登录。',C.green,'LOCAL');
  notes(s,'双认证方式兼顾统一身份和本机独立性。公开部署时应配置 HTTPS 和严格白名单。');
}

// 24 Data
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'DATA', '配置与运行数据留在部署端', '备份 data/ 即可保留主要运行状态；敏感目录默认不进入 Git。');
  const files=[['settings.json','模型、机器人和系统配置'],['conversations.json','对话历史与上下文'],['skills.json','Skills 元数据与内容'],['runtime.ndjson','运行事件与操作日志'],['vnc/','VNC 密码文件与日志'],['screenshots/','任务产生的截图']];
  files.forEach((a,i)=>{const x=.72+(i%2)*6.1,y=1.88+Math.floor(i/2)*1.38;card(s,x,y,5.72,1.03,a[0],a[1],i%2?C.green:C.blue,'FILE');});
  notes(s,'运行数据保存在 data 目录，便于迁移和备份。强调这个目录可能包含敏感信息，需要限制权限。');
}

// 25 Deployment topology
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'PRODUCTION', '推荐的生产部署拓扑', 'HTTPS 反向代理是公网部署的边界，BrightBot 服务本身保留在内网。');
  const boxes=[['用户浏览器',.72,2.4,2.2,C.white,C.blue],['Caddy / Nginx',3.45,2.4,2.35,C.dark,C.dark],['BrightBot 主控',6.35,2.4,2.35,C.white,C.green],['远程节点',9.25,2.4,2.35,C.white,C.amber]];
  boxes.forEach(([t,x,y,w,fill,line])=>{s.addShape(pptx.ShapeType.roundRect,{x,y,w,h:1.08,rectRadius:.05,fill:{color:fill},line:{color:line,width:1.1}});s.addText(t,{x:x+.12,y:y+.4,w:w-.24,h:.22,fontSize:13,bold:true,color:fill===C.dark?C.white:C.ink,align:'center',margin:0});});
  for(let i=0;i<3;i++)s.addShape(pptx.ShapeType.line,{x:[2.95,5.82,8.72][i],y:2.94,w:.45,h:0,line:{color:C.blue,width:1.5,endArrowType:'triangle'}});
  s.addText('HTTPS',{x:2.85,y:2.55,w:.65,h:.18,fontSize:8,color:C.blue,align:'center',margin:0});
  s.addText('127.0.0.1:8787',{x:5.62,y:2.55,w:1.0,h:.18,fontSize:8,color:C.blue,align:'center',margin:0});
  s.addText('出站 HTTPS / WSS',{x:8.4,y:2.55,w:1.15,h:.18,fontSize:8,color:C.blue,align:'center',margin:0});
  s.addShape(pptx.ShapeType.roundRect,{x:1.25,y:4.65,w:10.85,h:1.0,rectRadius:.05,fill:{color:C.pale},line:{color:'BADCEB'}});
  s.addText('建议：systemd 守护 · .env 权限 600 · 定期备份 data/ · 防火墙只开放 HTTPS',{x:1.55,y:5.0,w:10.25,h:.26,fontSize:12,bold:true,color:C.blue,align:'center',margin:0});
  notes(s,'生产环境由反向代理终止 TLS，BrightBot 只监听本机或内网。远程节点只需出站访问。');
}

// 26 Troubleshooting
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'TROUBLESHOOTING', '常见问题如何定位', '先区分认证、节点、VNC 和模型四条链路。');
  const probs=[['节点不在线','检查 node-client 日志、主控地址、共享令牌和唯一节点 ID。'],['VNC 黑屏','确认屏幕共享已开启、VNC 监听地址和系统权限。'],['画面卡顿','检查网络 RTT、VNC 编码协商和是否存在重复会话。'],['模型失败','验证 Base URL、API Key、模型 ID 和服务端返回。'],['机器人离线','检查平台凭据、扫码状态和长连接日志。'],['登录失败','检查 OIDC 回调地址、白名单或本机管理员凭据。']];
  probs.forEach((a,i)=>{const x=.72+(i%2)*6.1,y=1.86+Math.floor(i/2)*1.39;card(s,x,y,5.72,1.05,a[0],a[1],i%2?C.amber:C.blue,'!');});
  notes(s,'故障排查先按链路拆分。节点在线不代表 VNC 正常，VNC 正常也不代表模型和机器人正常。');
}

// 27 Open source
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'OPEN SOURCE', '公开代码，也公开协作入口', 'GitHub 用于版本管理，官方论坛用于经验分享与社区讨论。');
  card(s,.72,2.0,5.75,3.6,'GitHub','源代码与版本历史\nIssues 问题反馈\nPull Requests 代码贡献\n部署文档与 LICENSE\n\ngithub.com/BrightWeb-Dev-Team/BrightBot',C.blue,'GH');
  card(s,6.88,2.0,5.75,3.6,'官方论坛','使用经验\n部署案例\n功能讨论\n版本公告\n社区分享\n\nblog.brightweb.top',C.green,'BLOG');
  notes(s,'介绍开源仓库和官方论坛。鼓励用户把部署经验、兼容性问题和功能建议沉淀到社区。');
}

// 28 License
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'LICENSE', 'BrightWeb Community License 1.0', '允许使用、修改和分发，同时要求保留版权、许可证与产品署名。');
  const rules=[['允许','使用、复制、修改、发布与商业分发',C.green],['要求','保留 LICENSE、版权声明和可见署名',C.blue],['修改版','明确说明包含修改，不暗示官方背书',C.amber],['第三方','依赖和 vendor 组件继续遵循各自许可证',C.cyan],['商标','不额外授予名称、Logo 或商标使用权',C.red],['免责声明','软件按现状提供，不包含任何形式的担保',C.muted]];
  rules.forEach((a,i)=>{const x=.72+(i%2)*6.1,y=1.86+Math.floor(i/2)*1.39;card(s,x,y,5.72,1.05,a[0],a[1],a[2],String(i+1).padStart(2,'0'));});
  notes(s,'简要介绍自定义许可证，重点是允许使用和修改，但必须保留署名和许可证。');
}

// 29 Roadmap
{
  const s = pptx.addSlide('BRIGHTBOT'); addTitle(s, 'ROADMAP', '已经能用，仍在快速迭代', '目标是从个人控制台成长为小型团队的 AI 与设备协作入口。');
  const now=[['已完成','AI 对话与多机器人'],['已完成','Skills 与定时任务'],['已完成','网页终端与设备控制'],['已完成','多节点与 noVNC']];
  const next=[['下一步','弱网远程桌面优化'],['下一步','节点权限与操作审批'],['下一步','完整任务审计日志'],['下一步','Skills 分享与版本管理']];
  s.addText('NOW',{x:.75,y:1.95,w:1.3,h:.3,fontSize:13,bold:true,color:C.green,margin:0});
  now.forEach((a,i)=>card(s,.72,2.38+i*.93,5.75,.72,a[1],'',C.green,'✓'));
  s.addText('NEXT',{x:6.92,y:1.95,w:1.3,h:.3,fontSize:13,bold:true,color:C.blue,margin:0});
  next.forEach((a,i)=>card(s,6.9,2.38+i*.93,5.75,.72,a[1],'',C.blue,'→'));
  notes(s, '13:30–14:30 当前状态与路线图\n已经实现主要控制链路。下一步重点是远程桌面性能、权限、审批、审计和 Skills 生态。');
}

// 30 End
{
  const s = pptx.addSlide(); s.background={color:C.dark};
  s.addImage({path:logo,x:5.92,y:.72,w:1.5,h:1.5});
  s.addText('让 AI、机器人、Skills\n和真实设备协同工作',{x:1.6,y:2.55,w:10.15,h:1.15,fontSize:31,bold:true,color:C.white,align:'center',margin:0,fit:'shrink'});
  s.addText('BrightBot 已开源，欢迎体验、提交 Issue 与参与开发',{x:2.4,y:4.1,w:8.55,h:.35,fontSize:13,color:'C9D4DC',align:'center',margin:0});
  s.addShape(pptx.ShapeType.roundRect,{x:3.15,y:5.05,w:7.05,h:.62,rectRadius:.05,fill:{color:'17242E'},line:{color:C.blue,width:1}});
  s.addText('github.com/BrightWeb-Dev-Team/BrightBot',{x:3.4,y:5.27,w:6.55,h:.2,fontSize:11,bold:true,color:C.cyan,align:'center',margin:0});
  s.addText('官方论坛  blog.brightweb.top',{x:4.45,y:6.0,w:4.45,h:.25,fontSize:11,color:C.white,align:'center',margin:0});
  s.addText('谢谢大家',{x:5.15,y:6.72,w:3.05,h:.28,fontSize:15,bold:true,color:C.white,align:'center',margin:0});
  notes(s, '14:30–15:00 总结\nBrightBot 不是另一个聊天页面，而是让模型、机器人、Skills 和真实设备协同工作的统一入口。\n项目已开源，欢迎体验和参与开发。谢谢大家。');
}

pptx.writeFile({ fileName: path.resolve('docs/BrightBot-30页分享.pptx') });
