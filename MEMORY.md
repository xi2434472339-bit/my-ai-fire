# MEMORY

## 2026-06-27

- LedgerTable 组件拆分规则：`@/components/LedgerTable` 作为对外入口和 store 编排层；移动端卡片、PC 表格、列配置、排序图标、状态/渠道徽标、行操作按钮放在 `src/components/ledger-table/`，子组件通过 props 接收数据和回调，不直接新增 store 业务逻辑

## 项目记忆

- 项目名称：戈瓦记账本 (sales-ledger)
- 云端同步使用腾讯云 CloudBase，环境 ID: sales-ledger-d9gp6k3tz489082a1
- Firebase 代码存在于 src/lib/firebase.ts 但未被实际使用（死代码）
- 密码存储在环境变量 VITE_ACCESS_PASSWORD 中
- 本地开发默认禁用云同步（VITE_ENABLE_CLOUD_SYNC=false）
- 云同步闸门位于 tcb.ts 的 isTcbConfigured()

## 关键设计决策

- 软删除：记录删除后标记 deletedAt，30 天自动清理
- 同步策略：5 秒轮询 + updatedAt 时间戳判断
- push 前合并：maybePushToCloud 先 fetchLedger() → mergeRecordsForSync() → pushLedger()
- mergeRecordsForSync 按 id 合并，record.updatedAt 较新的记录获胜
- removedRecords 用于同步永久删除/清空回收站，removedAt 晚于 record.updatedAt 时记录不再恢复
- hydrateFromCloud 全量替换本地 records，sanitizeRecord 必须保留 deletedAt
- Dashboard 汇总：仅统计已选中记录
- FooterSummary 汇总：统计当前筛选后表格实际显示的记录，不受 selectedIds 影响
- 自动备份：useAutoBackup 在打开网页且距离上次备份超过 12 小时时触发；CloudBase 可用时写 backups 集合，本地模式写 localStorage.sales-ledger-backups
- 自动备份状态：autoBackupEnabled 默认开启，lastBackupAt 与开关一起持久化到 sales-ledger-storage；backupStatus 仅用于当前页面显示备份中/成功/失败
- 手动备份：BackupStatus 中的“立即备份”直接调用 createLedgerBackup，不受 12 小时自动备份间隔限制，成功后刷新 lastBackupAt
- 备份时间字段：backups 保留 UTC ISO createdAt，同时新增 createdAtLocal（Asia/Shanghai，YYYY-MM-DD HH:mm:ss）和 timezone=Asia/Shanghai
- 数据变更延迟备份：store 的 lastDataChangedAt 由新增/编辑/删除/结账/恢复/永久删除/清空回收站/Excel 导入/汇率修改触发；useAutoBackup 监听后 3 分钟无继续变化才备份
- backups 权限检测：testBackupPermission 只操作 CloudBase backups 集合，新增 isPermissionTest 测试数据后立即删除同一条测试数据，不触碰 ledgers 集合
- 环境安全：VITE_APP_ENV=development 时强制禁用云同步
- 超过 30 天的 deletedAt tombstone 在 push 合并时转入 removedRecords
- 移动端 UI 规范：优先使用 Tailwind 响应式分支，移动端账单列表用 `md:hidden` 卡片视图，PC 端表格用 `hidden md:block` 保留原布局
- 移动端筛选规范：搜索常驻展示，渠道/客户/状态/日期等高级筛选折叠展示，并显示激活筛选数量
- 移动端批量操作规范：选中记录后使用底部固定操作条处理批量结账/删除，主内容区需保留底部安全留白
- 移动端弹窗规范：新增/编辑、确认弹窗优先使用底部贴边 + 内部滚动，桌面端保持居中弹窗

## 已知陷阱

- sanitizeRecord 返回字段必须对齐 LedgerRecord，漏字段会导致 pull 时数据丢失
- 旧数据没有 updatedAt 时，sanitizeRecord 会自动补默认值用于同步合并
- push 从前是全量覆盖，现已改为 fetch-merge-push 流程
- 旧客户端如果在永久删除后继续编辑同一条旧记录，并产生更晚 updatedAt，可能赢过 removed tombstone
