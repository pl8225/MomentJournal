package com.qneruck.momentjournal;

import android.content.*;
import android.database.Cursor;
import android.net.Uri;
import android.provider.DocumentsContract;
import android.provider.DocumentsContract.Document;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.*;
import org.json.JSONObject;

/** Append-only verified SAF output. Journal contains only opaque names, provider IDs
 * and digests. Never write through a previously opened document or delete a file. */
final class SafCandidate72 {
    interface Guard { void check() throws Exception; }
    static String hash(String s)throws Exception{return hash(s.getBytes(StandardCharsets.UTF_8));}
    static String hash(byte[] bytes)throws Exception{
        return hex(MessageDigest.getInstance("SHA-256").digest(bytes));
    }
    static String hex(byte[] b){
        StringBuilder s=new StringBuilder();
        for(byte v:b)s.append(Character.forDigit((v>>>4)&15,16)).append(Character.forDigit(v&15,16));
        return s.toString();
    }
    static void require(boolean b)throws IOException{if(!b)throw new IOException("Invalid backup or stale context");}
    static void envelope(String text)throws Exception{
        require(text.length()>0 && text.length()<=64*1024*1024);
        JSONObject j=new JSONObject(text);
        require("MomentJournalEncrypted".equals(j.getString("format")) && j.getInt("version")==1 &&
            "PBKDF2-SHA256".equals(j.getString("kdf")) && j.getInt("iterations")==600000 &&
            "AES-256-GCM".equals(j.getString("cipher")) &&
            android.util.Base64.decode(j.getString("salt"),0).length==16 &&
            android.util.Base64.decode(j.getString("iv"),0).length==12 && j.getString("data").length()>24);
    }
    static Uri tree(Context ctx)throws IOException{
        String raw=ctx.getSharedPreferences("mj126_backup_folder",0).getString("tree",null);
        require(raw!=null);Uri tree=Uri.parse(raw);
        for(UriPermission p:ctx.getContentResolver().getPersistedUriPermissions())
            if(tree.equals(p.getUri())&&p.isReadPermission()&&p.isWritePermission())return tree;
        throw new IOException("No persisted access");
    }
    static String digest(ContentResolver resolver,Uri file)throws Exception{
        MessageDigest d=MessageDigest.getInstance("SHA-256");
        try(InputStream in=resolver.openInputStream(file)){
            require(in!=null);byte[] chunk=new byte[65536];int size=0;
            for(int n;(n=in.read(chunk))!=-1;){size+=n;require(size<=64*1024*1024);d.update(chunk,0,n);}
            return hex(d.digest());
        }
    }
    static final class Result {
        final String id,sha,name;
        final boolean resumed;
        Result(String id,String sha,String name,boolean resumed){this.id=id;this.sha=sha;this.name=name;this.resumed=resumed;}
    }
    static void requireVerified(Context ctx,Uri tree,String operation,String id,String sha)throws Exception{
        JSONObject rec=new JSONObject(ctx.getSharedPreferences("mj72_candidates",0)
            .getString(hash(tree.toString()+"|"+operation),"{}"));
        require(rec.optBoolean("verified")&&id.equals(rec.getString("id"))&&sha.equals(rec.getString("sha")));
    }
    static synchronized Result write(Context ctx,Uri tree,String operation,String text,Guard guard)throws Exception{
        envelope(text);byte[] body=text.getBytes(StandardCharsets.UTF_8);require(body.length<=64*1024*1024);
        String sha=hash(body),key=hash(tree.toString()+"|"+operation);
        SharedPreferences log=ctx.getSharedPreferences("mj72_candidates",0);
        ContentResolver resolver=ctx.getContentResolver();
        String raw=log.getString(key,null);
        JSONObject rec=raw==null?new JSONObject():new JSONObject(raw);
        String parent=DocumentsContract.getTreeDocumentId(tree);
        Uri children=DocumentsContract.buildChildDocumentsUriUsingTree(tree,parent);
        guard.check();require(tree(ctx).equals(tree));
        String found=null,name=rec.optString("name","");
        Set<String> before=new HashSet<>();
        try(Cursor c=resolver.query(children,new String[]{Document.COLUMN_DOCUMENT_ID,Document.COLUMN_DISPLAY_NAME},null,null,null)){
            require(c!=null);
            while(c.moveToNext()){
                String id=c.getString(0);require(id!=null&&before.size()<10000);before.add(id);
                if(raw!=null&&(id.equals(rec.optString("id",""))||name.equals(c.getString(1)))){
                    require(found==null);found=id;
                }
            }
        }
        if(found!=null){
            Uri existing=DocumentsContract.buildDocumentUriUsingTree(tree,found);
            String old=rec.getString("sha"),actual=digest(resolver,existing);
            if(old.equals(actual)){
                guard.check();require(tree(ctx).equals(tree));
                require(log.edit().putString(key,rec.put("verified",true).put("id",found).toString()).commit());
                return new Result(found,old,name,true);
            }
            // Never overwrite or clean up a failed or externally changed file.
            // A previously verified output that changed requires manual inspection.
            require(!rec.optBoolean("verified",false));
        }
        guard.check();require(tree(ctx).equals(tree));
        name="MomentJournal-backup-"+UUID.randomUUID()+"-encrypted.json";
        rec=new JSONObject().put("name",name).put("sha",sha);
        require(log.edit().putString(key,rec.toString()).commit());
        Uri file=DocumentsContract.createDocument(resolver,DocumentsContract.buildDocumentUriUsingTree(tree,parent),"application/json",name);
        require(file!=null&&Objects.equals(tree.getAuthority(),file.getAuthority()));
        String id=DocumentsContract.getDocumentId(file);
        require(id!=null&&!id.equals(parent)&&!before.contains(id));
        require(log.edit().putString(key,rec.put("id",id).toString()).commit());
        guard.check();require(tree(ctx).equals(tree));
        try(OutputStream out=resolver.openOutputStream(file,"w")){
            require(out!=null);out.write(body);out.flush();
        }
        require(sha.equals(digest(resolver,file)));
        guard.check();require(tree(ctx).equals(tree));
        require(log.edit().putString(key,rec.put("verified",true).toString()).commit());
        return new Result(id,sha,name,false);
    }
}
