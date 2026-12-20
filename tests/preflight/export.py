"""Run the actual stream comparator with JDK 21. Never open Android documents."""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess
src=Path('native/MomentDataPlugin.java').read_text(encoding='utf8')
callback=src.split('void exportResult(',1)[1].split('void importFile(',1)[0]
assert callback.index('Base64.decode')<callback.index('bytes.length>LIMIT')<callback.index('openOutputStream')<callback.index('matchesDocument')
assert 'matchesDocument(file,bytes)' in src
method=src[src.index('private static boolean matchesBytes'):src.index('private byte[] readFolderBytes')]
with TemporaryDirectory() as d:
    path=Path(d)/'Check.java'
    path.write_text('import java.io.*;import java.util.*;class Check{'+method+"""
    public static void main(String[] args)throws Exception{
        for(int n:new int[]{0,1,32767,32768,32769,1048576,67108864}){
            byte[] a=new byte[n];new Random(115).nextBytes(a);
            if(!matchesBytes(new ByteArrayInputStream(a){
                public int read(byte[] b,int off,int len){return super.read(b,off,Math.min(len,173));}
            },a))throw new AssertionError();
            if(matchesBytes(new SequenceInputStream(new ByteArrayInputStream(a),new ByteArrayInputStream(new byte[1])),a))throw new AssertionError();
            if(n>0){
                if(matchesBytes(new ByteArrayInputStream(a,0,n-1),a))throw new AssertionError();
                byte[] bad=a.clone();bad[n-1]^=1;
                if(matchesBytes(new ByteArrayInputStream(bad),a))throw new AssertionError();
            }
        }
        if(matchesBytes(null,new byte[0]))throw new AssertionError();
        try{matchesBytes(new InputStream(){public int read()throws IOException{throw new IOException();}},new byte[1]);throw new AssertionError();}catch(IOException expected){}
        System.out.println("PASS export ordering, short reads, 0..64MiB, truncation, corruption, suffix, null and I/O failure");
    }}""",encoding='utf8')
    subprocess.run(['java',str(path)],check=True)