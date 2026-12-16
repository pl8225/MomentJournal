package com.qneruck.momentjournal;

/** Design probe only. Not wired to WorkManager or a data store. */
public class BackupPolicy70Test {
    enum Decision { CANCEL, CURRENT, NEED_PERMISSION, NEED_KEY, RETRY, STAGE, RECHECK }
    record Snapshot(long generation,long revision,boolean encrypted,boolean external){}
    record Runtime(boolean permitted,boolean keyAvailable,boolean enoughSpace,
                   boolean powerOk,boolean networkOk,boolean remoteProvider){}
    static Decision decide(Snapshot request,Snapshot live,Runtime env,long verifiedRevision,boolean staged) {
        if(!request.equals(live))return Decision.CANCEL;
        if(verifiedRevision==live.revision)return Decision.CURRENT;
        if(live.external&&!env.permitted)return Decision.NEED_PERMISSION;
        if(live.encrypted&&!env.keyAvailable)return Decision.NEED_KEY;
        if(!env.enoughSpace||!env.powerOk||live.external&&env.remoteProvider&&!env.networkOk)return Decision.RETRY;
        return staged?Decision.RECHECK:Decision.STAGE;
    }
    static void check(Decision expected,Decision actual,String name){
        if(expected!=actual)throw new AssertionError(name);
        System.out.println("PASS "+name+" "+actual);
    }
    public static void main(String[] args) {
        Snapshot req=new Snapshot(1,2,true,true);
        Runtime ok=new Runtime(true,true,true,true,false,false);
        check(Decision.STAGE,decide(req,req,ok,1,false),"offline local provider");
        check(Decision.CANCEL,decide(req,new Snapshot(2,2,false,true),ok,1,false),"policy changed");
        check(Decision.CANCEL,decide(req,new Snapshot(1,3,true,true),ok,1,true),"superseded source");
        check(Decision.CURRENT,decide(req,req,ok,2,false),"duplicate request");
        check(Decision.RECHECK,decide(req,req,ok,1,true),"interrupted readback");
        for(int i=0;i<5;i++){
            Runtime fault=new Runtime(i!=0,i!=1,i!=2,i!=3,i!=4,true);
            check(i==0?Decision.NEED_PERMISSION:i==1?Decision.NEED_KEY:Decision.RETRY,
                  decide(req,req,fault,1,true),new String[]{"permission","restart without key","space","battery","offline remote"}[i]);
        }
    }
}
