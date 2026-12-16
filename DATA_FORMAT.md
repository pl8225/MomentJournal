# 数据交换规范 · Web 基准及 Android 迁移要求

## 现有 Web 基准（静态源码检查）

- `MomentJournal` JSON envelope，schemaVersion=1，appVersion=1.26.0。
- exportType 为 `full-backup` 或 `records`。
- 字段包括 exportedAt、checksumAlgorithm、checksum、data。现有生成器使用 CRC32，读取器也接受 SHA-256；CRC32 是误损检测，不是认证机制。
- 完整 data 包含 state 和 preferences；记录导出包含选取范围及字段信息。
- `MomentJournalEncrypted` 加密外层由现有 Web Crypto 实现，使用 AES-GCM；保持现有加密文件及旧版备份的读入兼容。具体 KDF、盐、IV、编码参数以冻结源码为准，不在未验证情况下修改。
- MD、CSV、XLSX、HTML 有特定的数据交换表示；不可假定任意第三方文件可完整还原。PDF 不作为恢复格式。
- 当前导入大小限制为 64 MiB；Android 需同时限制解压后大小、记录数量、内存消耗，确保合法导出能被重新导入。

## Android 目标

便携备份继续与 Web 互通；设备内部存储格式可以独立升级，不可直接把 SQLite 或 Keystore 私有材料作为便携备份。

完整备份保存记录、关联物质、生命体征、心率、历史版本、回收站、模板、主题及可迁移配置和使用状态；排除设备密钥、密码验证器、系统权限、生物识别凭据与递归历史备份。外部导出用途区分归档/分享；隐藏交换字段同样执行内容筛选。

恢复支持完整覆盖（仅完整备份）、合并、仅新增。预览后才写入，保留原数据快照，验证结构和关联、容量与冲突，失败回滚。对旧 schema 逐步迁移，未知新版拒绝或明确提示，不静默丢弃。新旧版本及跨平台逐字段往返测试是发行门槛。

## Alpha 1 native persistence

Keep `moment-journal-v253.db`, alias `MomentJournal.store.v253`, and the old `snapshots` table. The new `migration-v1260-alpha1` marker imports only missing newly supported keys on an already migrated installation. `momentJournal.export22` is a raw format string; history keys follow `momentJournal.backupHistory25.(auto|safe).<timestamp>.<12 lowercase hex digits>`. New portable backups retain the existing Web format; native legacy snapshots are old raw state, not full Web Final envelopes. Native file picker transfers bytes using Base64 (64 MiB input/output cap, memory constraints may impose lower practical limits). Native DB stores encrypted values under the device key even if portable backup encryption is off.

### Alpha 2
继续使用原有 MomentJournal schemaVersion 1 / MomentJournalEncrypted v1；新增 Android 前端偏好保存在 state.settings（A2 后缀）。文件夹 URI 与最后一次文件夹写入时间为本设备配置，不随备份迁移。外部备份使用原有便携 JSON/加密 JSON，不引入 Android 专属格式。外部备份写入后逐字节校验；迁移先验明文结构及校验、再创建并验证新密文，旧内容 SHA-256 未变化方可删除原明文。

Alpha 3 新增布局配置由 optsA3 验证并纳入现有 settings 对象；不改交换格式版本和设备专属安全凭据规则。hrCapPosition41 允许 module（旧版不能识别时将使用其默认布局）。
