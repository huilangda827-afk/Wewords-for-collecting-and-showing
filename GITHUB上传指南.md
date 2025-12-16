# GitHub 上传指南

## 前提条件

1. **安装 Git**
   - 下载地址：https://git-scm.com/download/win
   - 安装时选择"Add Git to PATH"
   - 安装完成后重启命令行

2. **创建 GitHub 账号**
   - 访问：https://github.com
   - 注册账号（如果还没有）

## 上传步骤

### 方法1：使用命令行（推荐）

1. **初始化 Git 仓库**
   ```bash
   cd d:\multisim\Wewords
   git init
   ```

2. **添加所有文件**
   ```bash
   git add .
   ```

3. **创建首次提交**
   ```bash
   git commit -m "Initial commit: 信工102吐槽大会项目"
   ```

4. **在 GitHub 创建新仓库**
   - 登录 GitHub
   - 点击右上角 "+" → "New repository"
   - 仓库名称：`wewords` 或 `roast-session`
   - 选择 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"
   - 点击 "Create repository"

5. **连接本地仓库到 GitHub**
   ```bash
   git remote add origin https://github.com/你的用户名/仓库名.git
   ```
   例如：`git remote add origin https://github.com/username/wewords.git`

6. **推送代码到 GitHub**
   ```bash
   git branch -M main
   git push -u origin main
   ```

### 方法2：使用 GitHub Desktop（图形界面）

1. **下载 GitHub Desktop**
   - 访问：https://desktop.github.com/
   - 下载并安装

2. **登录 GitHub 账号**

3. **添加本地仓库**
   - File → Add Local Repository
   - 选择 `d:\multisim\Wewords` 文件夹
   - 如果提示不是Git仓库，点击"create a repository"

4. **提交并推送**
   - 在 GitHub Desktop 中填写提交信息
   - 点击 "Commit to main"
   - 点击 "Publish repository" 上传到 GitHub

### 方法3：使用 VS Code（如果已安装）

1. **打开项目**
   - 在 VS Code 中打开 `d:\multisim\Wewords` 文件夹

2. **初始化 Git**
   - 点击左侧源代码管理图标（或按 Ctrl+Shift+G）
   - 点击"初始化仓库"

3. **提交文件**
   - 点击"+"添加所有文件
   - 填写提交信息
   - 点击"提交"

4. **推送到 GitHub**
   - 点击"发布分支"
   - 选择 GitHub
   - 登录并创建仓库

## 注意事项

- `.gitignore` 文件已经配置好，会自动忽略 `node_modules` 等文件
- 确保不要上传敏感信息（如 API 密钥）
- 音频文件（`spin.mp3`, `win.mp3`）需要手动添加到 `/public` 文件夹

## 验证上传

上传成功后，访问 `https://github.com/你的用户名/仓库名` 应该能看到所有代码文件。


