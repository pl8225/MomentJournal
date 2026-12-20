// Adapter for the existing foreground heart-rate UI. The web build stays unchanged.
const HR = '0000180d-0000-1000-8000-00805f9b34fb';
const MEAS = '00002a37-0000-1000-8000-00805f9b34fb';
export function makeHeartBluetooth(client) {
  let init = null;
  const devices = new Map();
  async function ready() {
    if (!init) init = client.initialize({androidNeverForLocation:true}).catch(e=>{init=null;throw e;});
    await init;
    if (!await client.isEnabled()) throw new Error('请先开启手机蓝牙，再连接心率广播设备。');
  }
  function wrap(info) {
    const id=info.deviceId;
    if(devices.has(id)) return devices.get(id);
    const device=new EventTarget();
    device.id=id; device.name=info.name||'BLE';
    const characteristic=new EventTarget();
    characteristic.value=null;
    let active=false, generation=0;
    const gatt={connected:false,
      async connect(){
        const gen=++generation;
        await ready();
        if(gen!==generation) throw Error('连接已取消');
        await client.connect(id,()=>{
          if(gen!==generation)return;
          gatt.connected=false;active=false;generation++;
          device.dispatchEvent(new Event('gattserverdisconnected'));
        });
        if(gen!==generation){await client.disconnect(id).catch(()=>{});throw Error('连接已取消');}
        gatt.connected=true;return gatt;
      },
      async disconnect(){
        const wasActive=active; generation++;active=false;gatt.connected=false;
        if(wasActive) await client.stopNotifications(id,HR,MEAS).catch(()=>{});
        await client.disconnect(id).catch(()=>{});
      },
      async getPrimaryService(uuid){
        if(uuid!=='heart_rate'&&uuid!==HR)throw Error('Unsupported service');
        if(!gatt.connected)throw Error('设备未连接');
        return {async getCharacteristic(uuid){if(uuid!=='heart_rate_measurement'&&uuid!==MEAS)throw Error('Unsupported characteristic');return characteristic;}};
      }};
    characteristic.startNotifications=async()=>{
      if(!gatt.connected)throw Error('设备未连接');
      const gen=generation;active=true;
      try {await client.startNotifications(id,HR,MEAS,v=>{
        if(!active||generation!==gen)return;
        characteristic.value=v;characteristic.dispatchEvent(new Event('characteristicvaluechanged'));
      });} catch(e){active=false;throw e;}
      if(gen!==generation)throw Error('连接已取消');
      return characteristic;
    };
    device.gatt=gatt;devices.set(id,device);return device;
  }
  return {
    async requestDevice(){
      await ready();
      const result=await client.requestDevice({services:[HR]});
      if(!result?.deviceId)throw new DOMException('未选择设备','NotFoundError');
      return wrap(result);
    },
    async getDevices(ids=[]){
      // Browser-issued IDs are not Android MAC addresses; require a new selection.
      const valid=ids.filter(id=>/^([0-9a-f]{2}:){5}[0-9a-f]{2}$/i.test(id));
      if(!valid.length)return [];
      await ready();
      return valid.map(id=>wrap({deviceId:id}));
    }
  };
}
