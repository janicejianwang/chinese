# 在「中餐申遗」卡片里加精简版的「中餐里的中国道理」。用法：python3 cuheritage2.py 明文页.html ...
import sys,re
P=[('🌿','顺着自然吃','就地取材，顺着季节吃。靠海的福建、广东多海鲜，草原上多牛羊肉；「冬吃萝卜夏吃姜」，古人说「不时不食」。'),
   ('🏮','团圆和礼仪','一家人围在一起吃饭，是中国人最温暖的时刻。上菜的顺序、举杯动筷，都有礼数。不管走到哪里，尝到熟悉的味道，就会想起家。'),
   ('🔪','讲究和用心','做一道菜，从选菜、刀工到烹调，讲究色、香、味、形；还会照顾老人和小孩的口味。'),
   ('🤝','和而不同','不同的食材放在一起，味道刚刚好；各地的风味不一样，合在一起就是丰富的中国味道。世界各地有约70万家中国餐馆，把中国味道带给全世界。')]
SP='try{speak(this.dataset.q)}catch(e){}'
h=('<details class="cuher2" style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">📖 读一读：中餐里的中国道理</summary>'
   '<p style="margin:8px 0;line-height:1.8">这次申遗的不是某一道菜，而是中国人做饭、吃饭的一整套文化。古话说「<b>民以食为天</b>」，中国人的很多道理，都在「吃」里。</p><ol style="margin:0;padding-left:22px;line-height:1.8">')
for e,t,x in P:
    h+=f'<li><b>{e} {t}：</b>{x}<button class="btn sm" type="button" onclick="{SP}" data-q="{t}。{x}" aria-label="读" style="margin-left:6px">🔊</button></li>'
h+='</ol><p style="margin:8px 0 0;line-height:1.8">中餐申遗，申报的就是中国人每天过的日子。每个人好好吃饭、好好过日子，就是在传承中餐文化。</p></details>'
A='八大菜系都是中餐的一部分。</p>'
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read();s=re.sub(r'<details class="cuher2".*?</details>','',s,flags=re.S)
    assert s.count(A)==1,f;s=s.replace(A,A+h);open(f,'w',encoding='utf-8').write(s);print('ok')
