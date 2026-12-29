后面知识点：render 闭包 依赖关系 state

每次render都相当于函数执行
fetch相当于外部获取数据

组件 - render - （props/state/context）(数据变化因子) - 函数重新执行/重新计算 JSX变了（DOM情况） - DOM更新 - 浏览器repaint

hooks

useEffect： 建立&监听 副作用是和外部环境的交互
useCallback：不一定能提高性能 因为有自己的成本 （维护缓存& 比较依赖）
useState：react保存状态，重新渲染

window.innerWidth只执行一次 不会监听

下次内容：
fiber 调和引擎
react18 用来算 要改哪些DOM 的内部架构。组件函数执行产出JSX树，fiber把这棵树拆成可打断的小单元 有空继续 避免一次算完卡住点击 输入

state批处理
同一次事件里多次setState，react收成一次重新执行 不是设一次就render一次

function handleClick(){
setCount((c)=> c+1);
setCount((c)=> c+1);
setName("a");
} // 只重新执行这一遍，count +2，name 也更新

react18里promise，setTimeout里更新默认会批，想中间强制刷一帧才用flushSync

react的闭包
每次render都是一次函数调用 有自己的props/state，里面的函数（setTimeout，useEffect）闭上这一次的值，下次render会再造一套新的，旧回调不会自动换成新count

过期闭包
solution：依赖写全，函数式更新setCount(c=>c+1),或用useRef拿 最新值但不触发render，不是fiber的锅，是每次render一套闭包的必然结果。

SSR水合 hydration
SSR：服务器先跑一遍组件 吐出HTML 用户立刻能看见字
水合：浏览器下载JS后 react对着这份已有DOM把事件，state，fiber接上去 而不是再造一颗空的DOM
成功条件：服务器HTML和第一次客户端render的jsx对得上，对不上警告 甚至拆掉repaint
useEffect只在水合后的浏览器里跑 所以只在客户端有的数据 不要写进首次JSX 否则服务器和浏览器各画各的

useEffect / useLayoutEffect 比较
都是在DOM改完后跑副作用 可以return 清理函数 看依赖数组
区别：在哪个环节 以及会不会让用户先看到一帧旧画面

useEffect：DOM更新后 屏幕已经画完 不会挡住绘制；用于请求 订阅 定时器 打点；和网络 浏览器API通信
只在水合后的客户端跑，服务器上不跑
useLayoutEffect： DOM更新后，浏览器上色前；会挡住绘制，里面的活做完才paint；用于量尺寸，同步滚动，改布局以免闪一下；和已经在的DOM布局通信；尽量别用在SSR，服务器没有布局 还可能警告

react 用 DFS 算法

作业：反序列化 nodejs后端in lesson39/ 补全

作业： 用 JS 模拟简化的 fiber 算法（处理子节点- 看有无父节点 - completeWork）

fiber lane scheduler

WIP current

langraph - checkpointer
root.current === A
指针在current和WIP树之间来回调整 借鉴C++ 如果current树一直不用 会慢慢被GC掉
beginWork 向下解析任务 completeWork向上汇报结果

workLoopConcurrent 调度 线程让给浏览器
performUnitofWork 与workLoopConcurrent协作
双缓冲机制 并发不是竞态 是协调式

优先级规则：事先定好
调用setState产生更新时 确认优先级
分清render阶段（计算，协调fiber结构） beginWork（协调） - completeWork（处理hostText 文本节点）（更新）
commit route 阶段（不能中断 提交POM变更）

hostComponent：

<div id="App"></div>

functionComponent:
<Counter />

harness相当于限流 动态路由在子应用中选择
LLM（100个工具如何选择）与harness（确定性约束）相辅相成
