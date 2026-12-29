(() => {
 const dictionary = new Map(Object.entries(DICTIONARY))
 const prevent = 'pre,code,kbd,textarea,[contenteditable=true],.xterm,.monaco-editor,.cm-editor,.ProseMirror,.markdown-body,[role=treeitem],.diff-viewer,[data-message-id],[data-testid*=message-content],svg,script,style'
 const modelName = /\b(?:GPT[- ]?\d|Claude[- ](?:Opus|Sonnet|Haiku|\d)|Gemini[- ]\d|Grok[- ]\d|Qwen[- ]?\d|DeepSeek[- ]|o[134](?:-mini|-pro)?\b|Astra|Terra|Luna|Sol)\b|\bGPT[- ]?\d/i
 const translate = value => {
  if (!value || !/[a-z]/i.test(value) || value.length > 1000) return value
  const key = value.trim().toLowerCase()
  if(modelName.test(value))return value.replace(/\bthinking\b/gi,'推理').replace(/\bxhigh\b/gi,'极高').replace(/\bhigh\b/gi,'高').replace(/\bmedium\b/gi,'中').replace(/\blow\b/gi,'低').replace(/\bmax\b/gi,'最高')
  if(key==='ultra')return '超强'
  if(key==='persistent')return '持续'
  if(key==='sol')return '太阳'
  if(key==='luna')return '月亮'
  if(key==='terra')return '大地'
  if(key.includes('高')||key.includes('推理'))return value.replace(/high/gi,'高').replace(/medium/gi,'中').replace(/low/gi,'低')
  if(key.includes('notifications alt+'))return '通知 '+value.substring(value.lastIndexOf(' ')).replace(/alt/ig,'替换键')
  if(key.includes('guides complete'))return value.replace(/(\d+) of (\d+) guides complete/i,'已完成 $1 项，共 $2 项')
  if(key.includes('ctrl+')||key.includes('alt+')||key.includes('shift+'))return value.replace(/ctrl/gi,'控制键').replace(/alt/gi,'替换键').replace(/shift/gi,'换挡键').replace(/enter/gi,'回车键').replace(/escape/gi,'退出键').replace(/backspace/gi,'退格键').replace(/space/gi,'空格键')
  if(key.includes('loading usage limits'))return '正在加载用量限制'
  if(key.includes('no limits reported yet'))return '服务商暂未提供用量限制。'
  if(key.includes('how traycer picks')||key.includes('how traycer chooses'))return '设置创建子智能体时使用的编程工具、模型和推理强度。此设置不影响任务内的智能体。'
  if(/(?:[a-z]:[\\/]|[\w-]+\.(?:exe|js|json|cmd|ps1|sh)\b|https?:\/\/|\b[a-z]+\.[a-z]+-[a-z]+\b)/i.test(value))return value
  if(/^(?:ctrl|shift|alt|cmd)\+/i.test(key))return value.replace(/ctrl/gi,'控制键').replace(/shift/gi,'换挡键').replace(/alt/gi,'替换键').replace(/cmd/gi,'命令键')
  if(/\b(?:ctrl|shift|alt|cmd)\+\w/i.test(value))return value.replace(/\b(?:ctrl|shift|alt|cmd)\+(?:[a-z]+\+)*[a-z0-9,]+/gi,x=>x.replace(/ctrl/gi,'控制键').replace(/shift/gi,'换挡键').replace(/alt/gi,'替换键').replace(/cmd/gi,'命令键'))
  if(/^[A-Z]$/.test(value))return value
  if(key==='ask traycer anything. @ mention for context')return '有问题尽管问。输入 @ 引用上下文'
  if(key.startsWith('agents keep working after you quit traycer.'))return '退出应用后，智能体会继续工作。你仍可从其他设备连接到这台电脑。登录时主机会自动启动。'
  if(key.startsWith('logging and memory capture for the traycer'))return dictionary.get('logging and memory capture for the traycer app itself - this window, whichever host it points at. the level defaults to info; raise it to debug when capturing a problem for support, then set it back.')
  if(key.startsWith('how traycer launches terminals'))return '配置终端、主机和服务商工具的启动方式。新终端会立即采用新的命令行设置，主机环境变量将在重启后生效。'
  if(key.startsWith('instructions for choosing traycer agents'))return '指定智能体使用的工具、模型和推理强度。服务商内置的子智能体遵循服务商配置，没有独立的智能体编号。'
  if(key.startsWith('ctrl-click opens a link'))return '控制键加单击在默认浏览器中打开链接 · 替换键加单击切换选择 · 换挡键加单击在分栏中打开 · 单击鼠标中键在后台打开'
  if(key.includes('middle-click opens it in the background'))return '换挡键加单击在分栏中打开 · 单击鼠标中键在后台打开'
  if(key.startsWith('reorder with move up'))return '使用上移、下移或拖动手柄调整顺序。停用步骤后，其位置保持不变。重新打开此页时，仍停用的步骤会显示在以下选项上方：“'
  if(key.startsWith('cpu ')||key.startsWith('cpu:'))return value.replace(/cpu/gi,'处理器').replace(/state/gi,'状态').replace(/cores/gi,'核').replace(/procs/gi,'进程数')
  if(key.includes('good afternoon')||key.includes('good morning')||key.includes('good evening'))return value.replace(/good afternoon/gi,'下午好').replace(/good morning/gi,'早上好').replace(/good evening/gi,'晚上好')
  if(key.includes('start a fresh session from this transcript'))return value.replace(/start a fresh session from this transcript/gi,'根据这份对话记录开启新会话')
  if(key.includes('starts a fresh session from this transcript'))return value.replace(/starts a fresh session from this transcript/gi,'根据这份对话记录开启新会话')
  if(key.includes('click opens a tile in a split'))return '按住换挡键单击可在分栏中打开，单击鼠标中键可在后台打开。'
  if(key.includes('command')&&key.includes('judge approves'))return '审核器批准的命令'
  if(key.includes('terminal interface')&&key.includes('launch picker'))return '在终端启动智能体时使用的命令行工具。启动选项会自动填入此值，每次启动时都可以修改。'
  if (/^\d+ of \d+ guides complete/i.test(key)) return value.replace(/(\d+) of (\d+) guides complete/i,'已完成 $1 项，共 $2 项')
  if (/^\d+[smhd] (?:ago)?$/i.test(key)||/^\d+[smhd]$/i.test(key))return value.replace(/(\d+)([smhd])/i,(_,n,u)=>n+({s:'秒',m:'分钟',h:'小时',d:'天'})[u.toLowerCase()]).replace('ago','前')
  if (/^\d+% used$/i.test(key))return '已用 '+key.split(' ')[0]
  if (dictionary.has(key)) return value.replace(value.trim(),dictionary.get(key))
  if (/^(?:[a-z]:[\\/]|https?:|file:|[\w.-]+@|[\w.-]+\.[a-z]{2,}$)/i.test(key)) return value
  return value.replace(/[a-z]+(?:['’][a-z]+)?(?:[ -][a-z]+(?:['’][a-z]+)?)*/gi, phrase => {
   const words=phrase.split(' ')
   let result=''
   for(let i=0;i<words.length;){
    let end=Math.min(words.length,i+10)
    for(;end>i;end--){
     const part=words.slice(i,end).join(' ').toLowerCase()
     if(dictionary.has(part)){
      result+=dictionary.get(part)
      break
     }
    }
    if(end===i){
     result+=words[i]
     end++
    }
    i=end
   }
   return result
  })
 }
 const attributes=['title','aria-label','aria-description','placeholder','alt','data-tooltip']
 const seen=new WeakMap()
 function finish(value){
  if(modelName.test(value))return value
  return value.replace(/\bHigh\b/gi,'高').replace(/\bUltra\b/gi,'超强').replace(/\bPersistent\b/gi,'持续').replace(/\bEnter\b/gi,'回车键').replace(/\bBlink\b/g,'浏览器渲染引擎').replace(/\bNotifications\b/gi,'通知').replace(/\bSol\b/g,'太阳').replace(/\bTerra\b/g,'大地').replace(/\bLuna\b/g,'月亮').replace(/\bCtrl\+/gi,'控制键+').replace(/\bShift\+/gi,'换挡键+').replace(/\bAlt\+/gi,'替换键+').replace(/\bF11\b/g,'功能键十一').replace(/\b(\d+) of (\d+) guides complete\b/gi,'已完成 $1 项，共 $2 项').replace(/装入使用限制/g,'正在加载用量限制').replace(/否限制汇报告尚未\./g,'服务商暂未提供用量限制。').replace(/拖车在产生儿童拖车时如何选择编码剂、模型和推理。 这不能管理任务内智能体。/g,'设置创建子智能体时使用的编程工具、模型和推理强度。此设置不影响任务内的智能体。')
 }
 const changed=new WeakMap()
 function change(node){
  const el=node.nodeType===3?node.parentElement:node
  if(!el||el.nodeType!==1||el.closest(prevent))return
  if(node.nodeType===3){
   if(seen.get(node)===node.data)return
   const translated=finish(translate(node.data)).replace(/cpu 国家/gi,'处理器状态').replace(/\bcores\b/gi,'核').replace(/\bprocs\b/gi,'进程数').replace(/\bEpic\b/gi,'任务').replace(/\bToken\b/gi,'词元').replace(/\bJS\b/g,'脚本').replace(/\bGB\b/gi,'吉字节').replace(/\bCLI\b/g,'命令行')
   if(translated!==node.data)node.data=translated
   seen.set(node,node.data)
  }else{
   for(const attr of attributes){
    const text=el.getAttribute(attr)
    if(!text||changed.get(el)?.get(attr)===text)continue
    const translated=finish(translate(text)).replace(/cpu 国家/gi,'处理器状态').replace(/\bcores\b/gi,'核').replace(/\bprocs\b/gi,'进程数').replace(/\bEpic\b/gi,'任务').replace(/\bToken\b/gi,'词元')
    if(!changed.has(el))changed.set(el,new Map())
    changed.get(el).set(attr,translated)
    if(translated!==text)el.setAttribute(attr,translated)
   }
  }
 }
 function walk(node){
  change(node)
  if(node.nodeType!==1)return
  const walker=document.createTreeWalker(node,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT)
  while(walker.nextNode())change(walker.currentNode)
 }
 const observer=new MutationObserver(records=>{
  for(const item of records){
   if(item.type==='childList')item.addedNodes.forEach(walk)
   else change(item.target)
  }
 })
 observer.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attributes})
 walk(document.documentElement)
})()