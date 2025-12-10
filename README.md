# 仪器查询与出入库管理系统

一个基于HTML、CSS、JavaScript和Node.js开发的仪器查询与出入库管理系统，支持仪器信息管理、出入库登记、使用记录管理等功能，支持多用户数据共享。

## 功能特性

### 1. 仪器查询
- 支持按仪器管理编号进行搜索
- 仪器信息列表展示，包含编号、名称、规格、出厂编号、检定日期等
- 分页浏览功能，可调整每页显示数量

### 2. 仪器出入库管理
- 支持仪器出库操作
- 支持仪器入库操作
- 生成出入库台账，可打印和导出

### 3. 仪器使用记录
- 支持特定仪器的使用情况记录
- 可查看和编辑使用记录

### 4. 数据管理
- 后端服务器存储数据，支持多用户共享
- 自动保存功能
- 管理员模式，支持添加、删除仪器
- 支持数据导入导出

### 5. 有效期管理
- 显示仪器检定有效期
- 支持更新仪器有效期

## 技术栈

- **前端**：
  - HTML5：页面结构
  - CSS3：样式设计
  - JavaScript (ES6+)：交互逻辑
  - Fetch API：与后端通信

- **后端**：
  - Node.js：运行环境
  - Express：Web框架
  - CORS：跨域支持

## 项目结构

```
.
├── index.html          # 主页面HTML结构
├── styles.css          # 样式文件
├── script.js           # JavaScript逻辑
├── server.js           # Node.js后端服务器
├── package.json        # 项目依赖配置
├── package-lock.json   # 依赖版本锁定（安装依赖后生成）
├── README.md           # 项目说明文档
└── .gitignore          # Git忽略文件配置
```

## 安装与运行

### 1. 安装Node.js

项目需要Node.js环境来运行后端服务器。请按照以下步骤安装：

#### Windows系统
1. 访问 [Node.js官方网站](https://nodejs.org/zh-cn/)
2. 下载LTS版本（长期支持版）的安装包
3. 运行安装包，按照提示完成安装
4. 验证安装：打开命令提示符，运行 `node -v` 和 `npm -v`，如果显示版本号则安装成功

#### macOS系统
1. 访问 [Node.js官方网站](https://nodejs.org/zh-cn/) 下载安装包，或使用Homebrew安装：
   ```bash
   brew install node
   ```
2. 验证安装：运行 `node -v` 和 `npm -v`

#### Linux系统
1. 使用包管理器安装，例如Ubuntu：
   ```bash
   sudo apt update
   sudo apt install nodejs npm
   ```
2. 验证安装：运行 `node -v` 和 `npm -v`

### 2. 运行项目

1. 克隆或下载项目文件到本地
2. 打开命令行工具，进入项目目录
3. 安装项目依赖：
   ```bash
   npm install
   ```
4. 启动后端服务器：
   ```bash
   npm start
   ```
5. 打开浏览器，访问 `http://localhost:3000`

## 管理员功能

- 管理员密码：`fjjky1234`
- 登录后可添加新仪器、删除选中仪器
- 支持批量编辑仪器信息

## 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge

## API接口说明

### 仪器数据相关
- `GET /api/instruments` - 获取所有仪器数据
- `POST /api/instruments` - 添加新仪器
- `PUT /api/instruments` - 更新所有仪器数据
- `DELETE /api/instruments/:id` - 删除指定仪器

### 使用记录相关
- `GET /api/usage-records` - 获取所有使用记录
- `POST /api/usage-records` - 添加新使用记录
- `PUT /api/usage-records` - 更新所有使用记录

### 出入库数据相关
- `GET /api/inventory` - 获取出入库数据
- `PUT /api/inventory` - 更新出入库数据

## 更新日志

### v1.1.0 (2025-12-10)
- 新增Node.js后端支持
- 实现多用户数据共享
- 替换LocalStorage为后端API
- 优化数据管理功能

### v1.0.0 (2025-12-10)
- 初始版本发布
- 实现仪器查询功能
- 实现仪器出入库管理
- 实现使用记录管理
- 支持数据导入导出

## 许可证

MIT License
