JSON：把商品对象序列化成 JSON 字符串存进 Redis，取出来再反序列化成对象

L1-L5 01传输 字节流/文本字符串
L1 物理层 data link 以太网 bit 网线 光纤
L2
L3 IP 层 路由器
L4 传输层 TCP，DCP 由OS 提供
L5 应用层 应用软件 QQ wechat HTTP 协议 DNS 域名解析协议 本质是产生数据

接收 L1 到 L5
两头是电信号 中间光信号

写代码 机器运行 因为有电 数据都存放在内存中
JSON 是传输格式（有实体的内容）类似 word 的文本 跨平台跨语言传输的格式 所有语言都支持 有专门处理 json 的机制
JS对象是由V8 引擎管理
.stringfy()
.parse()

序列化成字符串
(1)文本序列化: xml yml和JSON是同行
可以存储

JSON保存成文件 或者保存到数据库

可以传输的二进制字符串 保留的过程:序列化
反序列化:JSON->JS 对应语言可以运行的结构

(2)二进制序列化: 体积小 传输快 0101

序列化：从前端传输到后端 通过网络层
http: fetch("")

数据存放在内存（堆/栈） map/set/string/bool 都是数据形态

代码如果只是写出来 只是文件 运行了才会创建对象 保存到内存 通过变量名访问到对象

html作用：数据的展示和收集

html和浏览器在语言上有兼容性

//课后作业 <script></script> 实现email和password登陆后保存传输给后端

GET / POST：HTTP 应用层（L5）的两种请求方法，告诉服务器「这次要干什么」
数据在内存里是 JS 对象；要过网络必须变成文本（JSON.stringify）再放进 HTTP 报文

GET：拿数据 / 查资源，不改服务器状态
- 参数挂在 URL 后面：/login.html?email=a@b.com&password=123456
- 没有 body（一般不传 JSON）
- 会被浏览器记录、收藏、缓存；长度有限
- HTML：<form method="get"> 点提交 = 跳转 + 刷新，密码会出现在地址栏
- fetch：fetch(url) 默认就是 GET

POST：提交数据 / 产生一次动作（登录、下单、写库）
- 数据放在请求体 body，URL 保持干净
- 适合 JSON：headers Content-Type: application/json + body: JSON.stringify(obj)
- 后端用 express.json() 反序列化成 req.body
- 不会进地址栏、不会被随便收藏成「带密码的链接」
- 登录必须 POST：有密码、会发 token、不是单纯「读一个页面」

对照本课两个页面：
index.html  form method="get"     浏览器默认提交，数据进 URL，没有序列化 JSON
login.html  fetch method:"POST"   对象 -> JSON 字符串 -> body -> /api/login
server.js   app.post("/api/login") 只接 POST；GET 打这个地址不会走登录逻辑

报文结构（都走 TCP，L4；区别在 L5 怎么放数据）：
GET  /login.html?email=... HTTP/1.1     数据在请求行
POST /api/login HTTP/1.1                数据在 body
Content-Type: application/json
{"email":"...","password":"..."}

幂等：同一个 GET 多点几次，语义是「再读一遍」
同一个 POST 登录多点几次，语义是「再提交一次动作」（可能多次发 token）

form 想自己用 JSON 传输：必须 script 里 preventDefault()，否则浏览器只会按 method 做默认提交，不会帮你 stringify


get/post (HTTP（L5）的请求方法)

GET /login.html?email=test@example.com&password=123456 HTTP/1.1
Host: localhost:8080

POST（fetch + JSON，数据在 body）：
POST /api/login HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{"email":"test@example.com","password":"123456"}

L4 都是 TCP 把这段文本送走。L5 的 HTTP 规定：GET 把参数编进 URL；POST 把正文放在空行后面
stringify 不是 GET/POST 本身，而是 POST 传结构化数据时的正文格式。GET 用的是 URL 编码，不是 JSON

登陆需要post?
1.pass不能进URL
2. login是动作 不是读取网页  成功后服务器发 token，属于「产生一次结果」
3.后端只挂post  app.post("/api/login") 不处理 GET，用 GET 打这个地址不会走核对账号的逻辑
4.JSON body 需要 POST（或 PUT/PATCH） GET 约定没有这类 body，对象序列化了也没地方放

浏览器默认提交:
method="get" → 拼 URL，整页跳转
ethod="post" → body 是 email=...&password=...（application/x-www-form-urlencoded），仍不是 JSON

GET = 问：把问题写在地址上，适合搜索、打开页面
POST = 交：把内容放进信封（body），适合登录、带 JSON 的作业链

对象在内存 → stringify 成文本 → POST 放进 body → 后端 parse 回对象。GET 跳过了中间这步 JSON，把字段直接贴在 URL 