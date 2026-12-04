import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
plt.rcParams['font.sans-serif']=['Microsoft YaHei']; plt.rcParams['axes.unicode_minus']=False

def figbase(title):
 fig,ax=plt.subplots(figsize=(13,5)); ax.set(xlim=(0,13),ylim=(0,5)); ax.axis('off'); ax.set_title(title,fontsize=19,weight='bold',pad=12); return fig,ax

def box(ax,x,y,w,h,text,c):
 ax.add_patch(FancyBboxPatch((x,y),w,h,boxstyle='round,pad=0.08',fc=c,ec='#32445a',lw=1.3)); ax.text(x+w/2,y+h/2,text,ha='center',va='center',fontsize=13,linespacing=1.6)
def arrow(ax,x1,x2,y): ax.annotate('',(x2,y),(x1,y),arrowprops=dict(arrowstyle='->',lw=2,color='#54657a'))
fig,ax=figbase('同是黑箱查询，读取的是两种不同结构')
ax.text(.2,4.15,'DJ',fontsize=16,weight='bold',color='#245b9a'); ax.text(.2,1.85,'Simon',fontsize=16,weight='bold',color='#bc5f2c')
box(ax,1.15,3.15,3.3,1.2,'输出分布：0 / 1\n全相同 或 各占一半','#e6f0ff'); arrow(ax,4.55,5.1,3.75);box(ax,5.2,3.15,3.25,1.2,'一次相干查询\n相位相加或抵消','#eff4fd');arrow(ax,8.55,9.1,3.75);box(ax,9.2,3.15,3.5,1.2,'读出：全零 / 非全零\n判断常数 / 平衡','#dcf2e6')
box(ax,1.15,.85,3.3,1.2,'输入配对：x 与 x⊕s\n两者输出相同','#ffeddc');arrow(ax,4.55,5.1,1.45);box(ax,5.2,.85,3.25,1.2,'相干查询 + 干涉\n每次产生一条约束','#fff4e8');arrow(ax,8.55,9.1,1.45);box(ax,9.2,.85,3.5,1.2,'读出：z·s = 0\n多条独立约束解出 s','#fce7e5')
ax.text(6.5,.2,'逻辑示意；Oracle 的相干实现是共同前提，非硬件结构图。',ha='center',fontsize=10,color='#4a5360');fig.tight_layout();fig.savefig('assets/figures/dj-simon-comparison-principle.png',dpi=170,bbox_inches='tight');plt.close(fig)
fig,ax=figbase('技术路线：两条线路怎样从查询走到答案')
for y,labels,colors in [(3.2,['叠加输入\n辅助位 |->','一次 U_f\n写入输出相位','H 后测输入\n全零或非全零','判断常数 / 平衡'],['#e6f0ff','#e6f0ff','#dcf2e6','#dcf2e6']),(1.0,['两寄存器\n输入作叠加','一次 U_f\n关联输入与输出','H 后测输入\n得到 z·s = 0','重复至秩 n−1\n模二消元得 s'],['#ffeddc','#ffeddc','#fce7e5','#fce7e5'])]:
 for i,(label,col) in enumerate(zip(labels,colors)):
  x=.2+i*3.25;box(ax,x,y,2.75,1,label,col)
  if i<3:arrow(ax,x+2.85,x+3.12,y+.5)
ax.text(6.5,.25,'Simon 图示假设 s ≠ 0；理想电路、承诺成立。',ha='center',fontsize=10,color='#4a5360');fig.tight_layout();fig.savefig('assets/figures/dj-simon-comparison-workflow.png',dpi=170,bbox_inches='tight');plt.close(fig)

