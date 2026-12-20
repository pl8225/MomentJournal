# V121 接续 · pl8225

唯一接续点为本地 astra-v121-delivery，运行源码 227c540，后续提交仅含验证文档。原基线 astra-v120-delivery 34859a7。独立工作树回看旧代码，不对已升级数据降级、覆盖、清空或卸载。未推送。

Windows 使用 JDK 21、SDK 36、Build Tools 36.0.0、Node 与 Python 3.12，配置 CHROMIUM_PATH 和 Python Playwright。根目录依次 npm ci、npm run build、npm test、python tests/preflight/run.py <空目录>，再以另一新目录复核。Build_Trial07.bat 读取外置 original 签名，勿替换证书。构建后执行 node scripts/verify-build-88.mjs verify output/trial07/BUILD_INPUTS_V121.json output/trial07/MomentJournal-1.26.9.apk output/trial07/BUILD_GATE_V121.json。源码包不含私钥。

证据解压后从 compare.html、ime-sandbox.html、summary.txt、stats.json、samples.json、joined.json 开始。summary.py 汇总现有对照，preflight-a/b 各有 summary.json。原始失败保留在 baseline、ime-before、transition121、cold、fix11。tests/121 对照使用两个版本各自构建的 www。禁止向定位器回灌应用自己的写入。脱敏采样处理使用 python review-device.py 文件.zip。

先按 RETEST 收集设备对照。重点对齐原生滚动、父容器和视觉视口，检查冷启动最短动画档、真实同步桥分段与长文首布局，随后复核首页及瀑布流尾帧。保留 V120 及更早开放项和依赖告警，逐项见 V121_REPORT 与 ASTRA_STATUS。无正式发布授权。
