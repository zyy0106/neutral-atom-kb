from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Rectangle, Circle, Polygon
from matplotlib import font_manager

OUT = Path(__file__).resolve().parents[1] / 'assets' / 'figures'
OUT.mkdir(parents=True, exist_ok=True)
msyh = Path(r'C:\Windows\Fonts\msyh.ttc')
if msyh.exists(): font_manager.fontManager.addfont(msyh)
plt.rcParams.update({'font.family': 'Microsoft YaHei' if msyh.exists() else 'Noto Sans CJK SC', 'axes.unicode_minus': False, 'mathtext.fontset': 'dejavusans'})
ink='#18293a'; muted='#435d73'; line='#d5e3ee'; blue='#15679a'; cyan='#087d81'; purple='#8353a5'; orange='#b8541b'; green='#27774c'; red='#ac3f44'

def canvas(h):
    fig=plt.figure(figsize=(12,h),facecolor='white'); ax=fig.add_axes([0,0,1,1]); ax.set(xlim=(0,120),ylim=(0,10*h)); ax.axis('off'); return fig,ax

def panel(ax,x,y,w,h,fc='#f5f9fc'):
    ax.add_patch(FancyBboxPatch((x,y),w,h,boxstyle='round,pad=0.0,rounding_size=1.4',fc=fc,ec=line,lw=1.15))

def txt(ax,x,y,s,size=12,c=ink,ha='left',bold=False):
    ax.text(x,y,s,fontsize=size,color=c,ha=ha,va='center',fontweight='bold' if bold else 'normal',zorder=6)

def arrow(ax,x,y,X,Y,c=ink,lw=2,style='-|>'):
    ax.annotate('',xy=(X,Y),xytext=(x,y),arrowprops=dict(arrowstyle=style,color=c,lw=lw,shrinkA=0,shrinkB=0),zorder=5)

def pts(ax,x,y,c,r=.55): ax.add_patch(Circle((x,y),r,fc=c,ec='white',lw=.6,zorder=7))

def save(fig,name):
    fig.savefig(OUT/name,dpi=210,facecolor='white'); plt.close(fig)

# Figure 1: optical/RF paths, synthetic potential profiles, and observation geometry.
f,a=canvas(8.4)
txt(a,4,80.1,'01  移动光晶格：从声光频移到原子图像',23,bold=True)
txt(a,4,75.6,'对向双束的等效物理图 · 示意，不按比例',11,muted)
panel(a,4,34,40,38); panel(a,47,34,69,38); panel(a,4,4,112,27)
txt(a,7,68.4,'A  声光调制器（AOM）',16,bold=True); txt(a,50,68.4,'B  对向光束在原子区重叠',16,bold=True)
panel(a,15,61,17,4.5,'#efe7f6'); txt(a,23.5,63.25,r'射频源  $f_{\mathrm{AOM}}$',11,purple,'center',True)
arrow(a,23.5,61,23.5,56.8,purple); txt(a,24.9,58.9,'换能器',10,purple)
a.add_patch(Rectangle((20.3,56.7),6.4,.9,fc=purple,ec='none',zorder=4))
a.add_patch(Rectangle((15,44),17,12.8,fc='#e1eef7',ec=blue,lw=1.2))
for x in [18,21,24,27,30]: a.plot([x-1.5,x+1.5],[45,55.6],color=purple,lw=1,alpha=.55)
arrow(a,8,49.3,21,49.3,blue); arrow(a,21,49.3,39.5,52.5,blue)
txt(a,8,46,'入射光',10,blue); txt(a,33,55.8,r'衍射光 $\nu_{\mathrm{out}}$',10,blue)
arrow(a,19,46.3,28,46.3,purple,1.5)
txt(a,7,40.35,'声波 → 折射率光栅 → 衍射光频移',11)
txt(a,7,36.9,r'彩色斜线：随声波移动的折射率条纹',8.8,muted)
# distinction between RF/optical path and geometry; the connector represents arm 1 only.
a.plot([39.5,45.5,45.5,51],[52.5,52.5,56.8,56.8],color=blue,lw=1.7,zorder=3)
arrow(a,51,56.8,79,56.8,blue,2.7); arrow(a,111,56.8,84,56.8,cyan,2.7)
txt(a,53,60.6,r'调频臂 $\nu_1$  ·  沿 $+x$',11,blue)
txt(a,109,60.6,r'参考臂 $\nu_2$  ·  沿 $-x$',11,cyan,'right')
a.add_patch(Rectangle((72,53.6),19,6.3,fc='#e3f1ef',ec='none',zorder=1))
for x in np.linspace(73,90,8): a.plot([x,x],[54.2,59.3],color=cyan,lw=1,alpha=.35,zorder=2)
pts(a,79.7,56.8,orange); pts(a,82,56.8,orange); pts(a,84.3,56.8,orange)
txt(a,50,50,r'光频差 $\Delta\nu=\nu_1-\nu_2$',11)
txt(a,50,46,'↓  相对相位随时间变化',10.5)
txt(a,50,42,'↓  光强条纹与势阱平移',10.5)
txt(a,50,37.7,'势阱对原子施加回复力',10.5)
txt(a,92,45,'原子信号光',9,cyan); txt(a,92,38.9,'成像光学',9,cyan)
a.add_patch(Polygon([[80.5,53.6],[86,53.6],[92,38.3],[74.5,38.3]],fc='#cfece9',ec='none',alpha=.85,zorder=1)); arrow(a,83.25,52.6,83.25,39.4,cyan,1.15)
a.add_patch(plt.matplotlib.patches.Ellipse((83.25,38.65),12,1.4,fc='white',ec=cyan,lw=1.2,zorder=5)); arrow(a,83.25,37.8,83.25,36.9,cyan,1.1)
a.add_patch(Rectangle((79.7,34.8),7.1,2.05,fc='#255b72',ec='none',zorder=6)); txt(a,92,35.9,r'底部相机：像素横坐标 $p_x$',9,ink)
# Lift captions above potential curves, shared x; atom displacement computed from well minima.
txt(a,7,27.4,r'C  势阱与原子：以 $\Delta\nu>0$ 为例',15,bold=True)
txt(a,104,27.3,'虚线：同一个势阱',10,muted,'right'); pts(a,106.5,27.3,orange,.48); txt(a,108,27.3,'原子',9,muted)
u=np.linspace(0,3.9,550); X=25+u*20.9
for y,shift,label in [(18.1,0,r'较早  $t_1$'),(8.4,.38,r'较晚  $t_2$')]:
    Y=y+5.4*(1-np.cos(2*np.pi*(u-shift)))/2
    a.plot(X,Y,color=blue,lw=2.2,zorder=4)
    xwell=25+(2+shift)*20.9
    a.plot([xwell,xwell],[y-.45,y+5.5],ls='--',lw=1.1,color=orange,zorder=3)
    for n in [1,2,3]: pts(a,25+(n+shift)*20.9,y,orange)
    txt(a,8.5,y+2.7,label,11,ink)
    arrow(a,22,y,22,y+4.8,muted,1.15)
    txt(a,20.7,y+4.7,r'$U$',10,muted,'right')
arrow(a,66.8,16.1,74.7,16.1,orange,1.3); txt(a,77.1,16.1,'阱底与受束缚原子的位移',9,orange)
arrow(a,25,5.9,106.5,5.9,muted,1.05); txt(a,109,5.9,r'$+x$',10,muted)
save(f,'lattice-principle.png')

# Figure 2: actual settings and observed signs; toy images and lines carry explicit labels.
f,a=canvas(8.6)
txt(a,4,82.1,'02  技术路线：从扫频拍照到零漂移区间',23,bold=True)
txt(a,4,77.5,'观测量：感兴趣区域（ROI）内最大信号的横向像素坐标',11,muted)
panel(a,4,43,33,30.5); panel(a,43,43,33,30.5); panel(a,82,43,34,30.5)
panel(a,4,4,112,34)
for x,X in [(37,42.4),(76,81.4)]: arrow(a,x,57,X,57,muted,2)
a.plot([99,99,31],[43,40.5,40.5],color=muted,lw=2); arrow(a,31,40.5,31,38,muted,2)
txt(a,7,69,'1  设定 AOM 频率',14,bold=True)
txt(a,7,64.4,'每组选一个频率，保持设定',10.7)
for i,s in enumerate([r'$f_a$',r'$f_b$',r'$f_1$',r'$f_2$',r'$f_c$']):
    y=59.7-2.85*i; c=green if i==2 else red if i==3 else muted
    pts(a,8,y,c,.41); txt(a,9.6,y,s,10,c,bold=i in [2,3])
txt(a,46,69,'2  改变等待时间并拍照',14,bold=True)
txt(a,46,64.4,'同一频率下，比较多个延迟',10.7)
txt(a,47,60.9,'各延迟从同一起点计时',9.2,muted)
for x,y,t in [(54.3,56.9,r'$t_1$'),(59.7,53.7,r'$t_2$'),(65.1,50.5,r'$t_3$')]:
    arrow(a,48,y,x,y,cyan,1.45); pts(a,48,y,muted,.32); txt(a,x+1.3,y,t+' 后拍照',9.1,cyan)
txt(a,46,46.5,'对每个频率重复测量',9.1,muted)
txt(a,85,69,'3  从图像提取位置',14,bold=True)
u=np.linspace(0,1,92); v=np.linspace(0,1,53); xx,yy=np.meshgrid(u,v); z=np.exp(-((xx-.62)/.15)**2-((yy-.53)/.22)**2)
a.imshow(z,extent=(88,110,51.5,64.4),cmap='cividis',origin='lower',zorder=3,aspect='auto'); a.add_patch(Rectangle((92,53),14.7,10,fc='none',ec='white',linestyle='--',lw=1.1,zorder=4)); a.scatter([101.64],[58.34],marker='+',c='white',s=110,zorder=7)
a.plot([101.64,101.64],[57.9,49.1],ls='--',lw=1.1,color=orange,zorder=6)
arrow(a,88,49.1,111.7,49.1,muted,1.15); pts(a,101.64,49.1,orange,.43); txt(a,102.7,50.3,r'$p_x$',10,orange)
txt(a,85,46.7,'虚线框：ROI；十字：峰值（示意）',9.2,muted)
txt(a,7,34.2,'4  比较位置—时间斜率',14,bold=True); txt(a,67,34.2,'5  用反号夹住零点',14,bold=True)
a.plot([62,62],[7,16.1],color=line,lw=1.25); a.plot([62,62],[20.9,34],color=line,lw=1.25); arrow(a,58.7,18.5,65.3,18.5,muted,1.7)
arrow(a,12,11.7,52,11.7,muted,1.35); arrow(a,12,11.7,12,29.7,muted,1.35)
txt(a,9.1,29.7,r'$p_x$',10,muted,'center'); txt(a,51.7,8.6,r'等待时间 $t$',9,muted,'right')
arrow(a,15.5,21,43.5,27.3,red,2.4); arrow(a,15.5,19.3,43.5,13.9,green,2.4)
txt(a,44.8,27.7,r'$f_2$',9.3,red); txt(a,44.8,15.05,r'$f_1$',9.3,green)
txt(a,15.2,8.6,'示意线只表示斜率方向',9,muted)
txt(a,67,29.5,'频率较低时坐标减小，较高时坐标增大',10)
arrow(a,70,17.5,112,17.5,muted,1.5); a.plot([75,106],[17.5,17.5],lw=5,color='#aabfd2',solid_capstyle='round'); pts(a,75,17.5,green,.75); pts(a,106,17.5,red,.75)
txt(a,75,22,r'$s<0$',11,green,'center'); txt(a,106,22,r'$s>0$',11,red,'center'); txt(a,90.5,21.5,'零点所在区间',10,ink,'center',True)
txt(a,75,13.7,r'$f_1$',9.7,green,'center'); txt(a,106,13.7,r'$f_2$',9.7,red,'center')
txt(a,67,8.6,'判据：斜率随频率连续变化时，区间内有过零点。',9.1,muted)
save(f,'lattice-workflow.png')

# Other knowledge-base illustrations: synthetic diagrams only.
def title(ax,s,subtitle):
    txt(ax,4,45,s,22,bold=True); txt(ax,4,40.6,subtitle,11,muted)
def stage(ax,x,y,w,h,heading):
    panel(ax,x,y,w,h); txt(ax,x+2.3,y+h-3.4,heading,13,bold=True)
def link(ax,x,y,X,Y): arrow(ax,x,y,X,Y,muted,1.7)
def bright(ax,x,y,on,c):
    ax.add_patch(Circle((x,y),1.7,fc=c if on else 'white',ec=c,lw=1.6,zorder=7))

fig,a=canvas(4.9); title(a,'态选择性成像：先读 1，再读 0','三个时段观察同一组点位；纵向表示内部能量，横向表示操作顺序。')
for i,(heading,x) in enumerate([('①  读逻辑 1',4),('②  清除亮态原子',42),('③  读逻辑 0',80)]):
    stage(a,x,4,36,33,heading)
    for y,lab in [(25,r'$^3P_0$ 亚稳流形'),(12,'可成像基态')]:
        a.plot([x+4,x+31],[y,y],lw=1.3,c=muted); txt(a,x+4,y+2.4,lab,9,muted)
    if i==0:
        pts(a,x+18,25,cyan,.85); txt(a,x+16,21.7,r'$|0\rangle$',11,cyan)
        pts(a,x+27,25,orange,.85); arrow(a,x+27,24,x+27,13.3,orange); pts(a,x+27,12,orange,.85)
        txt(a,x+29,19.5,r'$|1\rangle$',10,orange); a.scatter([x+31],[12],s=120,marker='*',c=orange,zorder=9)
        txt(a,x+4,7.5,'拍第一帧：记录亮点',10)
    elif i==1:
        pts(a,x+18,25,cyan,.85); txt(a,x+16,21.7,r'$|0\rangle$',11,cyan)
        pts(a,x+23,12,orange,.85); arrow(a,x+24,12,x+31.5,15.5,orange)
        txt(a,x+4,7.5,'清除光将基态原子推出势阱',10)
    else:
        pts(a,x+20,25,cyan,.85); arrow(a,x+20,24,x+20,13.3,cyan); pts(a,x+20,12,cyan,.85)
        a.scatter([x+24],[12],s=120,marker='*',c=cyan,zorder=9); txt(a,x+22,19,r'$|0\rangle$',10,cyan)
        txt(a,x+4,7.5,'拍第二帧：记录另一态',10)
save(fig,'readout-principle.png')

fig,a=canvas(4.9); title(a,'两帧逐点取或，指定原子对取且','每行是一轮实验；A、B 是两个固定点位。空圈为本帧暗，实心为本帧亮。')
for x,w,t in [(4,25,'第一帧'),(32,25,'第二帧'),(60,25,'逐点合并'),(88,28,'整对保留')]: stage(a,x,4,w,33,t)
for i,(left,right) in enumerate([((1,0),(0,1)),((1,0),(0,0))]):
    y=23-i*10; combo=tuple(l or r for l,r in zip(left,right));
    for base,seq,c in [(4,left,orange),(32,right,cyan),(60,combo,blue)]:
        for dx,lab,k in [(9,'A',0),(17,'B',1)]:
            bright(a,base+dx,y,seq[k],c); txt(a,base+dx,y-3.2,lab,9,muted,'center')
    txt(a,102,y,'保留' if all(combo) else '剔除',13,green if all(combo) else red,'center',True)
for x,X in [(29,31.5),(57,59.5),(85,87.5)]: link(a,x,23,X,23)
save(fig,'readout-workflow.png')

fig,a=canvas(4.9); title(a,'CZ 的有效作用：只给双 1 加相位','两个量子比特共用一个条件相位操作，四个计算基分量依次对照。')
stage(a,4,4,45,33,'门线路与两个比特'); stage(a,53,4,63,33,'计算基的输入和输出')
for y,i in [(25,'A'),(15,'B')]:
    txt(a,9,y,i,11,muted); link(a,12,y,44,y)
a.plot([29,29],[15,25],color=blue,lw=2); pts(a,29,25,blue,.83); panel(a,26.8,12.8,4.4,4.4,'white'); txt(a,29,15,'Z',11,blue,'center',True)
for j,(src,dst) in enumerate([(r'|00\rangle',r'|00\rangle'),(r'|01\rangle',r'|01\rangle'),(r'|10\rangle',r'|10\rangle'),(r'|11\rangle',r'-|11\rangle')]):
    y=27-j*5.7; color=orange if j==3 else blue
    txt(a,66,y,f'${src}$',13,color,'center'); arrow(a,72,y,89,y,color,1.4); txt(a,99,y,f'${dst}$',13,color,'center')
save(fig,'cz-principle.png')

fig,a=canvas(4.9); title(a,'用基变换把隐藏的相位读出来','相位经 Hadamard 基变换成为概率差，再用两种测量基检查关联。')
stage(a,4,4,65,33,'制备与门操作'); stage(a,73,4,43,33,'两种测量基')
for y in [25,15]:
    txt(a,7,y,r'$|+\rangle$',12,blue); link(a,15,y,64,y)
a.plot([30,30],[15,25],c=blue,lw=2); pts(a,30,25,blue,.84); panel(a,27.8,12.8,4.4,4.4,'white'); txt(a,30,15,'Z',11,blue,'center',True)
panel(a,43,12.8,4.6,4.4,'white'); txt(a,45.3,15,'H',11,blue,'center',True); txt(a,30,8,'受控相位',9,muted,'center'); txt(a,47,8,'第二比特基变换',9,muted,'center')
txt(a,77,26,'Z 基',12,blue,bold=True); txt(a,87,26,'检查 00、11 的布居',11)
txt(a,77,16,'X 基',12,cyan,bold=True); txt(a,87,16,'检查同号关联',11)
link(a,69,20,72.7,20)
save(fig,'cz-workflow.png')

fig,a=canvas(4.9); title(a,'观测量怎样从图像中提取','亮点位置和点位占据是两类观测量；统一坐标和轮次后再比较。')
stage(a,4,4,54,33,'输运：追踪 ROI 峰值'); stage(a,62,4,54,33,'读出：提取同点位占据')
grid=np.linspace(0,1,64); X,Y=np.meshgrid(grid,grid); z=np.exp(-((X-.65)/.14)**2-((Y-.53)/.18)**2)
a.imshow(z,extent=(10,38,10,29),origin='lower',aspect='auto',cmap='cividis',zorder=3); a.add_patch(Rectangle((15,13),20,13,fc='none',ec='white',lw=1.5,ls='--',zorder=4)); a.scatter([28.2],[20.07],s=130,c='white',marker='+',zorder=6); a.plot([28.2,28.2],[20.07,8],ls='--',c=orange,lw=1.3,zorder=5); arrow(a,10,8,41,8,muted,1.3); txt(a,29,6.1,r'$p_x$',10,orange)
txt(a,40,21,'亮斑峰值',10); txt(a,40,17,'向横轴投影',10)
for row,(lab,sel) in enumerate([('帧 1',(1,0)),('帧 2',(0,1)),('合并',(1,1))]):
    y=26-row*8; txt(a,67,y,lab,10,muted); bright(a,89,y,sel[0],blue); bright(a,105,y,sel[1],cyan)
for x in [89,105]: a.plot([x,x],[9,28],ls='--',c=muted,alpha=.4,zorder=3)
save(fig,'analysis-observables.png')

fig,a=canvas(4.9); title(a,'实验数据：两条分析路线','记录设置和配准方式，再比较可复现的观测量。')
for x,heading in [(5,'提取观测量'),(45,'分组计算'),(85,'验证与报告')]: txt(a,x,35,heading,14,bold=True)
for y,steps,c in [(21,('ROI 峰值坐标','各频率拟合时间斜率','加密扫频 · 求过零点'),blue),(8,('两帧亮暗标签','占据逻辑与保留率','门对照 · 读出校准'),cyan)]:
    for x,label in zip([4,44,84],steps):
        panel(a,x,y,32,9); txt(a,x+16,y+4.5,label,11,c,'center',True)
    link(a,36,y+4.5,43.5,y+4.5); link(a,76,y+4.5,83.5,y+4.5)
save(fig,'analysis-workflow.png')
