import { Capacitor, registerPlugin } from '@capacitor/core';
import { BleClient } from '@capacitor-community/bluetooth-le';
import { makeHeartBluetooth } from './ble-adapter.mjs';
if (Capacitor.getPlatform()==='android') {
  window.MJAndroidNative=true;
  if (Capacitor.isPluginAvailable('MomentPerfetto')) window.MJPerfettoNative=registerPlugin('MomentPerfetto');
  if (Capacitor.isPluginAvailable('WidgetEvent75')) window.MJWidget75=registerPlugin('WidgetEvent75');
  if(Capacitor.isPluginAvailable('BluetoothLe')) window.MJNativeBluetooth=makeHeartBluetooth(BleClient);
  if (Capacitor.isPluginAvailable('MomentData')) window.MJDataNative=registerPlugin('MomentData');
  if (Capacitor.isPluginAvailable('MJPeriodic72')) window.MJPeriodic72=registerPlugin('MJPeriodic72');
  if (Capacitor.isPluginAvailable('MJPortable72')) window.MJPortable72=registerPlugin('MJPortable72');
  if (Capacitor.isPluginAvailable('MJVault72')) window.MJVault72=registerPlugin('MJVault72');
  if (Capacitor.isPluginAvailable('MomentSecurity')) window.MJSecurityNative=registerPlugin('MomentSecurity');
}
