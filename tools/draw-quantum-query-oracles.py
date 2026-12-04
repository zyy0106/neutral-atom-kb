"""Draw the ideal query circuits; run with Python and matplotlib."""
from pathlib import Path
import matplotlib.pyplot as plt
from matplotlib.patches import Arc, Circle, FancyBboxPatch, Rectangle

OUT = Path(__file__).resolve().parents[1] / 'assets' / 'figures'
OUT.mkdir(parents=True, exist_ok=True)
plt.rcParams['font.sans-serif'] = ['Microsoft YaHei', 'Noto Sans CJK SC', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False
INK, BLUE, TEAL, ORANGE = '#172d46', '#e5f0ff', '#daf3ea', '#ffecd9'


def setup(height, title):
    fig, ax = plt.subplots(figsize=(9.8, height * .61))
    ax.set(xlim=(0, 12), ylim=(0, height), aspect='equal')
    ax.axis('off')
    ax.text(.3, height-.33, title, color=INK, fontsize=20, weight='bold', va='center')
    return fig, ax


def wire(ax, y, label, wide=False):
    for off in ((-.04, .04) if wide else (0,)):
        ax.plot([2.13, 9.74], [y+off, y+off], lw=1.5, color=INK, zorder=1)
    ax.text(1.95, y, label, ha='right', va='center', color=INK, fontsize=14)


def gate(ax, x, low, high, label, color=BLUE, width=.94):
    b = FancyBboxPatch((x-width/2, low), width, high-low,
                       boxstyle='round,pad=0.02,rounding_size=0.11',
                       facecolor=color, edgecolor=INK, lw=1.35, zorder=3)
    ax.add_patch(b)
    ax.text(x, (low+high)/2, label, ha='center', va='center', fontsize=16, color=INK, zorder=4)


def meter(ax, x, y):
    gate(ax, x, y-.31, y+.31, '', TEAL, .76)
    ax.add_patch(Arc((x,y-.12), .42, .39, theta1=0, theta2=180, lw=1.4, color=INK, zorder=5))
    ax.annotate('', (x+.18,y+.15), (x-.035,y-.135),
                arrowprops=dict(arrowstyle='->', color=INK, lw=1.3), zorder=5)


def save(fig, suffix):
    fig.subplots_adjust(left=.01, right=.99, top=.99, bottom=.01)
    fig.savefig(OUT / f'quantum-query-oracles-{suffix}.png', dpi=190, facecolor='white')
    plt.close(fig)


fig, ax = setup(8.0, '两类相干查询线路：相位反冲与同标签干涉')
for top, bottom, phase in [(5.97,4.88,True), (2.59,1.5,False)]:
    ax.text(.3, top+.8, 'Deutsch / DJ / BV：条件翻转写入相位' if phase else 'Simon：同一输出标签对应两个输入',
            color=INK, fontsize=15, weight='bold')
    wire(ax, top, r'$A:\ |0^n\rangle$', wide=True)
    wire(ax, bottom, r'$Y:\ |1\rangle$' if phase else r'$Y:\ |0^n\rangle$', wide=not phase)
    gate(ax, 3.2, top-.32, top+.32, r'$H^{\otimes n}$', width=1.22)
    if phase:
        gate(ax, 3.2, bottom-.32, bottom+.32, '$H$', width=1.22)
    gate(ax, 5.44, bottom-.34, top+.34, '$U_f$', ORANGE, 1.18)
    gate(ax, 7.27, top-.32, top+.32, r'$H^{\otimes n}$', width=1.22)
    meter(ax, 8.78, top)
    ax.text(9.9,top, '读出 '+r'$z$', va='center', fontsize=14, color=INK)
    ax.text(9.9,bottom, '不测量', va='center', fontsize=13, color=INK)
    label = r'$(-1)^{f(x)}$ 写入地址相位；目标仍为 ' + r'$|-\rangle$' if phase else r'$x$ 与 $x\oplus s$ 保留在同一输出分支；读出满足 $z\cdot s=0$'
    ax.text(2.2, bottom-.66, label, fontsize=13, color=INK, va='center')
ax.plot([.3,11.55],[3.86,3.86], color='#cfdae4', lw=1)
ax.annotate('', (11.2,.44), (9.58,.44), arrowprops=dict(arrowstyle='->', lw=1.4,color=INK))
ax.text(9.37,.44,'时间',ha='right',va='center',fontsize=12,color=INK)
save(fig, 'principle')

fig, ax = setup(6.5, '两项查表 Oracle：门不变，隐藏数据可替换')
ax.add_patch(Rectangle((3.5, 1.50), 4.69, 3.7, lw=1.15, ec='#b28462', fc='#fff9f1', zorder=0))
coords = [4.75, 3.89, 3.03, 2.17]
for y, label in zip(coords, [r'$S_0:\ |a\rangle$',r'$S_1:\ |b\rangle$',r'$A:\ |x\rangle$',r'$Y:\ |y\rangle$']):
    wire(ax, y, label)
for x,y1,zero in [(4.75, coords[0], True),(6.92,coords[1],False)]:
    ax.plot([x,x], [coords[-1],y1], lw=1.6, color=INK,zorder=2)
    for yy in [y1,coords[2]]:
        ax.add_patch(Circle((x,yy),.092,fc='white' if zero and yy==coords[2] else INK,ec=INK,lw=1.4,zorder=4))
    y=coords[-1]; r=.17
    ax.add_patch(Circle((x,y),r,fc='white',ec=INK,lw=1.45,zorder=4))
    ax.plot([x-r,x+r],[y,y],color=INK,lw=1.3,zorder=5)
    ax.plot([x,x],[y-r,y+r],color=INK,lw=1.3,zorder=5)
    ax.text(x,1.78, '读 '+('$a$' if zero else '$b$'), ha='center',fontsize=13,color=INK,va='center')
ax.text(5.85,5.42, '一次外部查询',ha='center',fontsize=14,color=INK)
for y, label in zip(coords,['不变','不变',r'$|x\rangle$',r'$|y\oplus f(x)\rangle$']):
    ax.text(9.94,y,label,va='center',fontsize=13,color=INK)
ax.text(.45,.97, r'空心点：只在 $x=0$ 时开启。实心点：只在该控制位为 1 时开启。', fontsize=13,color=INK)
ax.text(.45,.46, '两组双控制翻转都不测量地址，因此叠加输入仍可干涉。', fontsize=13,color=INK)
save(fig, 'workflow')
