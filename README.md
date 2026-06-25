# 房屋租赁信息管理系统
## 项目简介
本项目是一套完整的**房屋租赁信息管理系统**，基于前后端分离架构开发，适用于课程设计、毕业设计演示。系统支持房源录入、租客签约、租金管理、租赁补助申请、用户权限管理等核心业务，前端采用独立 React 单页应用，后端提供标准化 REST 接口，数据持久化使用 MySQL。

## 技术栈
### 前端
- 框架：React 18
- 构建工具：Vite 5
- 样式：原生 CSS
- 状态管理：浏览器本地状态管理
- 图表：原生 CSS + SVG 简易图表，无第三方图表重型依赖

### 后端
- 框架：Spring Boot
- 接口规范：RESTful API
- 数据库：MySQL 8.0

### 版本控制
- Git + GitHub
- 仓库地址：https://github.com/shixinyu1689/property_Rental_information_Management_System.git

## 系统架构
```mermaid
flowchart LR
A["React前端界面"] --> B["Spring Boot后端接口"]
B --> C["MySQL数据库"]
A --> D["浏览器本地状态管理"]
```
1. 前端独立部署，通过 HTTP 请求调用后端接口完成登录、房源查询、租赁签约、补助申请等业务；
2. 后端负责业务逻辑、数据校验、数据库交互；
3. 前端本地存储缓存用户临时状态，减轻后端请求压力。

## 功能模块
### 1. 用户模块
- 用户登录、身份校验
- 普通租客 / 管理员权限区分
- 用户信息维护

### 2. 房源管理模块
- 房源信息新增、编辑、删除、查询
- 房源基础信息（户型、面积、租金、地址）维护
- 房源状态（空置/已出租）管理

### 3. 租赁签约模块
- 租客与房源绑定签约
- 租赁合同信息录入、查看
- 租期、租金记录管理

### 4. 租赁补助申请模块
- 租客提交租房补助申请
- 管理员审核申请单
- 申请记录查询与状态流转

## 环境部署指南
### 前置依赖
1. Node.js 16+（前端运行）
2. JDK 8 / JDK 17（SpringBoot后端）
3. MySQL 8.0
4. Git

### 1. 克隆项目
```bash
git clone https://github.com/shixinyu1689/property_Rental_information_Management_System.git
cd property_Rental_information_Management_System
```

### 2. 后端启动
1. 进入后端项目目录，修改 `application.yml` 数据库连接配置（账号、密码、数据库名）；
2. 执行 SQL 脚本初始化数据库表；
3. 使用 Maven / IDEA 运行 SpringBoot 启动类，默认端口 8080。

### 3. 前端启动
```bash
# 进入前端文件夹
cd frontend
# 安装依赖
npm install
# 本地开发启动
npm run dev
```
启动后访问 Vite 本地地址即可打开管理页面。

## Git 推送常见问题解决
### 问题1：SSL certificate problem 证书报错
```bash
# 全局关闭SSL校验（本地开发推荐）
git config --global http.sslVerify false
```

### 问题2：SSH 弹窗要求输入 git@github.com 密码
1. 切换回 HTTPS 远程地址
```bash
git remote set-url origin https://github.com/shixinyu1689/property_Rental_information_Management_System.git
```
2. GitHub HTTPS 登录密码使用个人访问令牌（Personal access token），而非网页登录密码。

## 项目说明
1. 前端采用独立单页应用设计，便于后续扩展页面、拆分业务组件；
2. 轻量化图表方案，减少第三方依赖，降低部署成本；
3. 整体架构简洁清晰，适合课程设计截图、答辩演示、功能演示；
4. 可扩展方向：添加房源图片上传、租金账单导出、消息通知模块。

## 作者信息
- GitHub：shixinyu1689
- 项目仓库：https://github.com/shixinyu1689/property_Rental_information_Management_System.git
```
