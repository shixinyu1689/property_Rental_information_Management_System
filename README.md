# 房屋租赁信息管理系统
## 项目简介
本项目为**前后端分离房屋租赁信息管理系统**，适用于软件工程课程设计/毕业设计演示。系统实现房源管理、租客签约、租金记录、租房补助申请、用户权限管控完整业务流程；前端独立React单页应用，后端基于Spring Boot提供REST接口，数据持久化采用MySQL 8.0，架构轻量化、易部署、便于答辩演示。

## 仓库地址
- Gitee：https://gitee.com/dmzsuxy/property_-rental_information_-management_-system-public.git
- GitHub：https://github.com/shixinyu1689/property_Rental_information_Management_System.git

## 技术栈
### 前端
- 核心框架：React 18
- 构建工具：Vite 5
- 样式方案：原生CSS
- 本地状态：浏览器本地存储管理
- 图表方案：原生CSS+SVG，无重型第三方图表依赖

### 后端
- 开发框架：Spring Boot
- 接口规范：RESTful API
- 数据库：MySQL 8.0

### 版本控制
- Git 分布式版本管理，同步推送Gitee + GitHub双平台

## 系统架构
```mermaid
flowchart LR
A["React前端界面"] --> B["Spring Boot后端接口"]
B --> C["MySQL数据库"]
A --> D["浏览器本地状态管理"]
```
1. 前端独立部署，通过HTTP请求完成登录、房源查询、租赁签约、补助申请等业务；
2. 后端统一处理业务逻辑、数据校验、数据库交互；
3. 浏览器本地缓存临时用户状态，减少后端重复请求。

## 核心功能模块
1. **用户权限模块**
   管理员/租客双角色区分、账号登录校验、个人信息维护
2. **房源管理模块**
   房源新增、编辑、删除、条件查询；房源空置/已出租状态管控
3. **租赁签约模块**
   房源与租客绑定签约、租赁合同录入、租期与租金记录查询
4. **租房补助模块**
   租客在线提交补助申请、管理员审核单据、申请记录全流程追溯

## 环境部署教程
### 前置依赖
1. Node.js 16+（前端编译运行）
2. JDK 8 / JDK 17（后端Spring Boot运行）
3. MySQL 8.0（数据库）
4. Git（代码拉取推送）

### 1. 拉取Gitee项目代码
```bash
# 克隆Gitee仓库
git clone https://gitee.com/dmzsuxy/property_-rental_information_-management_-system-public.git
cd property_-rental_information_-management_-system-public
```

### 2. 后端启动步骤
1. 进入后端项目目录，修改 `application.yml` 中MySQL数据库账号、密码、库名配置；
2. 执行项目内SQL初始化脚本，创建数据表；
3. IDEA/Maven运行SpringBoot启动类，后端默认端口：8080。

### 3. 前端启动步骤
```bash
# 进入前端文件夹
cd frontend
# 安装项目依赖
npm install
# 本地开发启动
npm run dev
```
启动完成后打开Vite本地访问地址即可进入管理系统页面。

## Gitee/GitHub 双仓库同步推送操作
### 1. 查看当前远程仓库配置
```bash
git remote -v
```
### 2. 配置双远程（推荐标准别名）
```bash
# origin 绑定GitHub
git remote set-url origin https://github.com/shixinyu1689/property_Rental_information_Management_System.git
# 新增gitee别名绑定Gitee仓库
git remote add gitee https://gitee.com/dmzsuxy/property_-rental_information_-management_-system-public.git
```
### 3. 提交代码并分别推送
```bash
# 提交本地修改
git add .
git commit -m "更新项目文档/功能代码"
# 推送至GitHub
git push origin master
# 推送至Gitee
git push gitee master
```

## Git推送常见问题解决方案
### 问题1：SSL证书校验失败报错
```bash
# 全局关闭SSL校验（本地课程开发环境适用）
git config --global http.sslVerify false
```

### 问题2：SSH弹窗要求输入 git@github.com 密码
1. 切换为HTTPS远程地址（上文配置已完成）
2. Gitee/GitHub HTTPS推送密码使用**私人令牌**，非网页登录密码
   - Gitee：个人主页 → 设置 → 私人令牌 → 新建令牌，勾选`projects`权限后复制使用

### 问题3：推送提示找不到远程仓库别名
推送命令需与`git remote -v`展示的远程别名保持一致；推荐统一将Gitee远程别名为`gitee`，简化推送指令。

## 项目拓展方向
1. 新增房源图片上传、在线预览功能；
2. 租金账单PDF导出、月度租金统计报表；
3. 站内消息通知、租期到期提醒功能；
4. 数据分页、高级筛选、多条件组合查询优化。

## 作者信息
- Gitee：dmzsuxy
- GitHub：shixinyu1689
- 项目仓库：https://gitee.com/dmzsuxy/property_-rental_information_-management_-system-public.git
```
