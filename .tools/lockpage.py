# 解密 / 加密课文页（PBKDF2-SHA256 20万次 + AES-GCM，沿用页面里原来的 salt，所以学生已记住的密码仍然有效）
# 用法： python3 lockpage.py dec 加密页.html 输出明文.html 密码
#        python3 lockpage.py enc 原加密页.html 明文.html 输出加密页.html 密码
import sys,re,base64,os,hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
def parts(s):
    t=max(re.findall(r'<script[^>]*>(.*?)</script>',s,re.S),key=len)
    S=re.search(r'const S="([^"]+)"',t).group(1);I=re.search(r',I="([^"]+)"',t).group(1);D=re.search(r',D="([^"]+)"',t).group(1);return S,I,D
def key(pw,S):return hashlib.pbkdf2_hmac('sha256',pw.encode(),base64.b64decode(S),200000,32)
if sys.argv[1]=='dec':
    s=open(sys.argv[2],encoding='utf-8').read();S,I,D=parts(s)
    open(sys.argv[3],'w',encoding='utf-8').write(AESGCM(key(sys.argv[4],S)).decrypt(base64.b64decode(I),base64.b64decode(D),None).decode());print('ok')
else:
    s=open(sys.argv[2],encoding='utf-8').read();S,I,D=parts(s);plain=open(sys.argv[3],encoding='utf-8').read().encode()
    iv=os.urandom(12);ct=AESGCM(key(sys.argv[5],S)).encrypt(iv,plain,None)
    nI=base64.b64encode(iv).decode();nD=base64.b64encode(ct).decode()
    s=s.replace(f'I="{I}"',f'I="{nI}"',1).replace(f'D="{D}"',f'D="{nD}"',1)
    open(sys.argv[4],'w',encoding='utf-8').write(s);print('ok',len(s))
