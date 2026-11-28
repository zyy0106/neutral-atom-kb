方形 $\pi$ 脉冲靠精确的转角翻转布居；原子看到的光强或共振频率不同时，同一脉冲往往不能同时翻转整团原子。绝热快速跃迁（adiabatic rapid passage，ARP）改为扫过共振，让原子沿同一条瞬时本征能量支从初态走到目标态。只要扫频覆盖各原子的共振，并且穿越时耦合足够强，布居转移就不再依赖精确的 $\pi$ 脉冲面积。

![两能级避免交叉与布洛赫矢量：由负失谐扫向正失谐，沿下能量支由 g 态到 e 态](figures/adiabatic-rapid-passage-principle.png)

*图 1｜固定耦合的两能级模型。左：灰色虚线是无耦合的裸态能量，绿色实线是实际跟随的下能量支。右：同一过程在布洛赫球的纵截面上表现为布洛赫矢量沿左侧半圆由南向北，两极是始末耦合关断或失谐远大于耦合时的极限。*

![ARP 通用实验工作流：以失谐和耦合时序驱动原子，分态计数并重复扫描比较](figures/adiabatic-rapid-passage-workflow.png)

*图 2｜通用实验时序与读出示意，不按比例，非论文数据。阴影带是不同速度原子相对于参考原子的共振偏移范围；参考失谐扫过此范围时，不同原子先后过共振。*

## 1. 在旋转系里，扫的是什么？

取初态 $|g\rangle$ 和目标态 $|e\rangle$；在拉曼跃迁中，它们可以是两个电子基态超精细能级，而不是基态与光学激发态。旋转系跟随驱动相位 $\phi_d(t)$，瞬时驱动角频率为 $\omega_d=\dot\phi_d$；对两光子拉曼过程，它是两束光的角频率差。以所选跃迁的实际共振角频率 $\omega_0$ 为参考，定义**驱动减共振**的失谐 $\Delta=\omega_d-\omega_0$。令 $\Omega(t)\geq 0$ 为实的有效拉比角频率，取驱动耦合沿布洛赫球的 $+x$ 轴；规定 $\sigma_z|e\rangle=|e\rangle$、$\sigma_z|g\rangle=-|g\rangle$，且 $\sigma_x$ 交换两态。$\Delta$ 与 $\Omega$ 均以 $\mathrm{rad\,s^{-1}}$ 表示。

在旋波近似下，略去共同能量（单位矩阵项）后，哈密顿量及其有效场写成

$$
H=\frac{\hbar}{2}(\Omega\sigma_x-\Delta\sigma_z),
\qquad \mathbf b=(\Omega,0,-\Delta).
$$

无耦合时，$|g\rangle$、$|e\rangle$ 的能量分别为 $+\hbar\Delta/2$、$-\hbar\Delta/2$。因此在负失谐端，下能量态接近 $|g\rangle$；在正失谐端，它接近 $|e\rangle$。耦合打开交叉处的能隙：利用 $(\mathbf b\cdot\boldsymbol\sigma)^2=R^2 I$，其中 $R=|\mathbf b|$、$I$ 为单位矩阵，可得

$$
R=\sqrt{\Delta^2+\Omega^2},\qquad E_\pm=\pm\frac{\hbar R}{2},\qquad E_+-E_-=\hbar R.
$$

共振时能隙为 $\hbar\Omega$；固定 $\Omega$ 时它也是最小能隙。图 1 中没有从下支跳到上支：翻转的是同一支所对应的裸态成分。

## 2. 什么时候能跟上？

布洛赫矢量 $\mathbf s=\langle\boldsymbol\sigma\rangle$ 满足 $\dot{\mathbf s}=\mathbf b\times\mathbf s$，绕瞬时有效场的进动角频率为 $R$。下本征态的布洛赫矢量是 $-\mathbf b/R$。令 $\theta$ 为有效场从 $+z$ 向 $+x$ 转过的角，则 $\sin\theta=\Omega/R$、$\cos\theta=-\Delta/R$。由此求出有效场方向的转速，并与进动率比较：

$$
\frac{|\dot\theta|}{R}=
\frac{|\Omega\dot\Delta-\Delta\dot\Omega|}{(\Omega^2+\Delta^2)^{3/2}}\ll 1.
$$

只有场转向比进动慢得多，布洛赫矢量才近似保持与场反平行。这是一条用于平滑、单次扫描的局域绝热设计判据。点表示对时间求导；比值无量纲。在共振点，它化为 $|\dot\Delta|\ll\Omega^2$，其中 $\Omega$ 取穿越瞬间的值。扫频可远离共振时快些，接近共振时慢些；“快速”并不意味着可以任意加快过共振。[1]

**有限扫描的三道关。** 首先，每个目标原子的失谐都应从负变正，且穿越时耦合不能过弱；扩大带宽而不延长时间，反而可能把穿越扫得太快。其次，开关耦合应在远离共振处平滑进行，始末宜有 $|\Delta|\gg\Omega$。若脉冲截断时耦合仍开着，本征态并不完全等于裸态；当 $|\Delta|\gg\Omega$ 时，单个端点的错误裸态成分约为 $\Omega^2/(4\Delta^2)$。最后，扫描不能长到让退相干或非目标跃迁主导；远失谐拉曼耦合虽可抑制中间光学态引起的自发散射，并不使散射为零。布居翻得好，也不等于不同原子的累积相位相同。[1,2]

## 3. 与方形 $\pi$ 脉冲相比

固定 $\Omega$ 与 $\Delta$ 的方形脉冲作用时间为 $\tau$ 时，布洛赫矢量绕固定轴转过 $R\tau$。从 $|g\rangle$ 出发，目标态布居为

$$
P_e(\tau)=\frac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\!\left(\frac{R\tau}{2}\right).
$$

共振时取 $\tau=\pi/\Omega$ 得到完全反转；光强改变 $\Omega$ 时，实际转角偏离 $\pi$，失谐则会倾斜转轴并压低可达布居。方形脉冲在共振和耦合都可精确标定时简单且短。ARP 用扫频覆盖与绝热跟随来换取对失谐和耦合变化的容忍度，代价通常是较长的脉冲以及需要协调两条波形。[1,2]

## 4. 冷原子拉曼实验：从频差到分态计数

以原子吸收第 1 束光的光子、受激发射到第 2 束光为例，$\omega_d=\omega_1-\omega_2$，有效波矢为 $\mathbf k_{\mathrm{eff}}=\mathbf k_1-\mathbf k_2$。相对于静止参考原子，速度 $\mathbf v$ 引起的共振角频率偏移为 $\mathbf k_{\mathrm{eff}}\cdot\mathbf v$，所以在其他频移相同时，单个原子的失谐是 $\Delta=\Delta_{\mathrm{ref}}-\mathbf k_{\mathrm{eff}}\cdot\mathbf v$。这里 $\Delta_{\mathrm{ref}}$ 已以参考原子的实际共振为零点，包含该跃迁的反冲频移。速度分布使各原子的共振时刻不同；扫描频差可让这些原子依次穿过共振。[1,2]

按图 2，制备 $|g\rangle$ 后在负失谐端开启耦合，扫过共振分布，再在正失谐端关掉耦合。随后用态选择性探测得到经背景与响应校正的原子数 $N_g,N_e$；以 $P_e=N_e/(N_g+N_e)$ 估计检出两态中的目标态比例。逐次改变扫频中心或耦合强度，与标定后的方形 $\pi$ 脉冲比较，检查高转移区的宽度；同时以初始原子数为基准跟踪 $N_g+N_e$，避免把损失或漏到其他态误判为高效率。

**公开实验。** Chen 等用冷却的 $^{87}\mathrm{Rb}$ 将原子从 $|F=1,m_F=0\rangle$ 向 $|F=2,m_F=0\rangle$ 转移，并记录布居随脉冲时间的变化（论文图 3(a)）（$F$ 为总角动量量子数，$m_F$ 为其投影量子数）。与常规拉曼脉冲相比，ARP 在他们的实验中提高了布居转移效率，并能容忍更大的失谐。他们还用多脉冲序列测得动量转移最高达 $14\hbar k$ 的干涉条纹（沿用论文的单光子反冲动量单位 $\hbar k$，其中 $k$ 是光波数）。这一数值是多脉冲干涉实验的结果，不是单次跃迁概率。[2]

## 参考文献

1. K. Kotru 等，《Large-Area Atom Interferometry with Frequency-Swept Raman Adiabatic Passage》，*Physical Review Letters* **115**, 103001（2015），[DOI: 10.1103/PhysRevLett.115.103001](https://doi.org/10.1103/PhysRevLett.115.103001)。用于扫频跟随、拉曼速度选择性和误差机制。
2. X.-L. Chen 等，《Robust large-momentum-transfer atom interferometry with Raman adiabatic rapid passage》，*Optics Communications* **573**, 131005（2024），[DOI: 10.1016/j.optcom.2024.131005](https://doi.org/10.1016/j.optcom.2024.131005)。用于铷原子布居转移比较和多脉冲干涉结果。
