# ZHA Quirks Lab

A personal Home Assistant Marketplace experiment by Oniums. The first supported device is the **SNZB-09P SenseGuard Indoor Siren**. This repository is independently maintained. ZHA continues to own the device and its entities.

## 安装试用

1. 使用 Home Assistant **2026.12.2 或更新版本**，先配置好 ZHA。首版针对 2026.12.2 的 ZHA 依赖测试。
2. [在 Marketplace 打开 ZHA Quirks Lab](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Oniums&repository=zha-quirks-lab&category=integration)，确认添加自定义仓库，然后安装。也可以从设置 → Marketplace → 通过链接添加，输入本仓库地址并选择 Integration。
3. [启用 ZHA Quirks Lab](https://my.home-assistant.io/redirect/config_flow_start/?domain=zha_quirks_lab)，阅读提示并确认。新设备按 ZHA 的常规流程配对，已有设备请直接打开原来的设备页。
4. 查看设备页上的报警开关、音色、音量和持续时间。首次对存量设备应用规则时，集成可能重载一次 ZHA，期间同一协调器下的设备会短暂不可用。

每次发布都通过同一个集成更新。安装更新后按 HA 提示重启。仓库通过链接分发。

## 09P 仪表盘控制卡

已安装实验集成的用户，在 Marketplace 更新到 **v0.2.0**，按 HA 提示重启并刷新浏览器。首次安装的用户先完成上面的「启用 ZHA Quirks Lab」。

1. 打开可编辑的仪表盘，进入 **编辑 → 添加卡片**，搜索 **SNZB-09P**。
2. 选择 **SNZB-09P · Siren**，在设备列表里选择报警器并保存。只有一台时会预选，配对多台时按名称和区域区分。
3. 首页显示报警状态、电量、供电方式和防拆状态。点击「启动报警」后需再次确认，正在报警时点「停止报警」即可停止。
4. 展开「报警设置」可以分别开启声光、选择设备支持的音色和音量。填写时长后点击「应用」。

卡片直接使用 ZHA 实体，跟随设备和实体改名。缺失的状态显示为「—」，对应控件在实体禁用或不可用时无法操作。可以在「设置 → 设备与服务 → 实体」中筛选这台设备并启用所需实体。卡片随集成自动加载，无需另加仪表盘资源。

## SNZB-09P

The quirk maps the alarm switch to the device's FC11 start and stop commands. It exposes sound, light, volume, duration, external power and tamper status. Devices with firmware below 1.1.9 or an unknown version get 10 base sound presets. Firmware 1.1.9 and later gets five additional chimes.

The quirk suppresses the default IAS WD and IAS Zone entities on endpoint 1. Automations calling the old siren entity may need to target the new switch and use switch actions. Preserve any existing automation configuration before changing its target.

An already registered model-specific SNZB-09P handler takes precedence at lab setup. If you previously installed a local copy of this quirk, check its source before comparing results. To roll back, remove the lab integration and its Marketplace files, then restart Home Assistant to restore devices using the remaining ZHA rules.

## Verification and provenance

The automated tests exercise device matching, firmware-dependent presets, alarm commands and reports, battery behavior, registration ownership and the decision to reload ZHA. Marketplace installation on a live HA system, entity migration and radio behavior of this package still need hardware testing.

The handler and device tests come from [zigpy/zha-device-handlers PR 5136](https://github.com/zigpy/zha-device-handlers/pull/5136), commit [957545d](https://github.com/Oniums/zha-device-handlers/commit/957545d5c31c8b7604839555260addc3eeed4cec). The packaging adaptation builds the entries in an isolated registry so enabling and disabling the integration controls their lifetime. The original project and this distribution use the [Apache License 2.0](LICENSE).

Run the tests in a virtual environment with Python 3.12 or later:

```sh
python -m pip install -r requirements-test.txt
python -m pytest -q
```
