# ManboCode

ManboCode 是基于 OpenCode 的 AI 编程助手，支持任意 OpenAI 兼容 API。

## 快速安装

### 前置条件

- [Node.js](https://nodejs.org) >= 18
- [bun](https://bun.sh) 运行时

### 步骤

```bash
# 1. 克隆项目
git clone <你的仓库地址>
cd MiMo-Code-main/MiMo-Code-main

# 2. 安装依赖
cd packages/opencode
bun install

# 3. 配置你的 AI 服务（见下方"配置"章节）

# 4. 启动
bun run --conditions=browser src/index.ts
```

### Windows 一键启动

把 `manbocode.cmd` 放到 PATH 目录（如 `C:\Users\<你的用户名>\AppData\Roaming\npm\`），脚本会自动查找项目位置。

## 配置

配置文件位置：
- Windows: `C:\Users\<你的用户名>\.config\manbocode\manbocode.json`
- macOS/Linux: `~/.config/manbocode/manbocode.json`

把示例文件复制为正式配置：

```bash
cp manbocode.json.example manbocode.json
```

### 最小配置示例

```json
{
  "model": "myapi/default",
  "provider": {
    "myapi": {
      "name": "我的AI服务",
      "npm": "@ai-sdk/openai-compatible",
      "options": { "baseURL": "https://your-api.com/v1" },
      "key": "sk-your-key",
      "models": {
        "default": { "name": "默认模型" }
      }
    }
  }
}
```

### 字段说明

| 字段 | 必填 | 说明 |
|------|------|------|
| `model` | 是 | 默认模型，格式 `provider-id/model-id` |
| `small_model` | 否 | 轻量任务用的小模型 |
| `provider.<id>.name` | 是 | 显示名称 |
| `provider.<id>.npm` | 是 | AI SDK 包名 |
| `provider.<id>.options.baseURL` | 视情况 | API 地址 |
| `provider.<id>.key` | 否 | API Key（也可用环境变量） |
| `provider.<id>.models` | 是 | 模型列表 |

### 常用 npm 包名

- `@ai-sdk/openai` — OpenAI
- `@ai-sdk/anthropic` — Claude
- `@ai-sdk/google` — Gemini
- `@ai-sdk/openai-compatible` — 任何 OpenAI 兼容 API

## License

MIT
