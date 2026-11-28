驱动频率与原子跃迁共振时，脉冲面积决定布洛赫矢量转多少，驱动相位相对于参考脉冲决定绕哪条赤道轴转。要实现 Pauli $Y$，先用拉比振荡定出 $\pi$ 脉冲，再用 Ramsey 干涉定出带方向的正交相位；只看两个基态是否互换，分不出 $X$ 门和 $Y$ 门。

![整体物理图：共用时钟、两条拉曼光路与原子处拍频；从驱动正交分量到布洛赫赤道轴与正 Y 半周旋转](figures/bloch-phase-control-principle.png)

*图 1｜以双光子拉曼驱动为例：相位定义在原子处；布洛赫坐标不是实验室的空间坐标。*

![技术路线图：拉比脉冲面积扫描、Ramsey 四相位读出与插入待测半周脉冲的门轴对照](figures/bloch-phase-control-workflow.png)

*图 2｜校准用三组序列。曲线和点位为理想示意，不是实验数据。*

## 旋转坐标系：两路正交驱动怎样变成两条轴

用单个受俘获中性原子的两个长寿命态作比特，以下选 $E_1-E_0=\hbar\omega_0>0$。在有序基 $\{|0\rangle,|1\rangle\}$ 中，取 $Z=\operatorname{diag}(1,-1)$，$X$ 的两个非对角元都是 $1$，$Y_{01}=-i$、$Y_{10}=i$。布洛赫矢量 $\mathbf r=(\langle X\rangle,\langle Y\rangle,\langle Z\rangle)$ 的北极是 $|0\rangle$，南极是 $|1\rangle$，正转按右手定则。设参考载波角频率为 $\omega_d$、失谐为 $\delta=\omega_d-\omega_0$；角频率用 $\mathrm{rad/s}$，相位用弧度。忽略单位算符项，把实的横向驱动写成

$$
\begin{aligned}
H_{\rm lab}/\hbar &=-\tfrac{\omega_0}{2}Z+f(t)X,\\
f(t)&=I(t)\cos\omega_dt+Q(t)\sin\omega_dt\\
&=\Omega(t)\cos[\omega_dt-\phi(t)],\\
I&=\Omega\cos\phi,\qquad Q=\Omega\sin\phi.
\end{aligned}
$$

这里 $I,Q$ 是**作用在原子上的**同相、正交包络，$\Omega=\sqrt{I^2+Q^2}\ge 0$ 是共振拉比角频率；它们不是电子学面板上未经标定的电压。拉曼驱动可先消去远失谐的中间态，再在两个长寿命态内对等效耦合做下述旋转波推导；后续公式中的 $\delta$ 应按工作光强下的跃迁频率计算，或显式计入差分光移。

定义 $|\psi_{\rm lab}\rangle=S|\psi_{\rm rot}\rangle$，其中 $S=\exp(i\omega_dtZ/2)$。于是

$$
\begin{aligned}
H_{\rm rot}&=S^\dagger H_{\rm lab}S-i\hbar S^\dagger\dot S,\\
S^\dagger XS&=X\cos\omega_dt+Y\sin\omega_dt.
\end{aligned}
$$

把 $f(t)$ 乘进第二式，$\cos^2\omega_dt$、$\sin^2\omega_dt$ 各留下常数 $1/2$，交叉项只在 $2\omega_d$ 振荡。当包络的变化速率、失谐和耦合都远小于载频，忽略这些快项，得到

$$
H_{\rm rot}\simeq\tfrac{\hbar}{2}(IX+QY+\delta Z).
$$

因此 $\dot{\mathbf r}=(I,Q,\delta)\times\mathbf r$。固定 $Q=0$ 才把轴限制在 $xz$ 平面；共振且相位恒定时，轴在赤道上，方位角为 $\phi=\operatorname{atan2}(Q,I)$。此时取 $\Theta=\int_{\rm pulse}\Omega(t)\,dt$，脉冲算符为

$$
\begin{aligned}
R_\phi(\Theta)&=\cos(\Theta/2)\,\mathbb 1\\
&\quad-i\sin(\Theta/2)(X\cos\phi+Y\sin\phi).
\end{aligned}
$$

令 $\phi=\pi/2$ 且 $\Theta=\pi$，得到 $R_{\pi/2}(\pi)=-iY$。例如 $|0\rangle\mapsto |1\rangle$，$|1\rangle\mapsto -|0\rangle$；整个算符乘以 $i$ 才是矩阵 $Y$，但这个共同相因子不改变单比特门的测量统计。负 $y$ 轴的 $\pi$ 旋转得到 $+iY$，同样只差整体相位；若要区分正负轴，应做半脉冲的相位干涉，而非比较两次翻转概率。

## 相位零点：先定参考，再量相对相位

“静态相位”指扣去载波随时间转动后，脉冲内近似不变的相位偏置，不是电磁波自带的绝对零点。约定同一时钟、触发方式和参考路径下某个脉冲在原子处定义 $+x$，随后所有相位都相对于它。对吸收光束 1、受激发射到光束 2 的拉曼过程，取各束正频场相位为 $\mathbf k_j\cdot\mathbf r_a-\omega_j t+\varphi_j$；这里 $\mathbf r_a$ 是原子位置，$\mathbf k_j$、$\omega_j$、$\varphi_j$ 是第 $j$ 束光的波矢、角频率和相位常数。上跃迁耦合取两束场的乘积（第二束取复共轭），所以原子处包络相位包含

$$
(\mathbf k_1-\mathbf k_2)\cdot\mathbf r_a+\varphi_1-\varphi_2,
\qquad \omega_d=\omega_1-\omega_2.
$$

光路传播和耦合矩阵元可再贡献相位；与参考相减后，静态**共同**偏置消去，差分偏置仍需校准。换触发模式、改变光路或移动原子都可能改变相对相位。驱动关闭时也要明确相位累加器是持续运行还是按已知规则重置；否则同一指令相位在下一脉冲未必对应同一布洛赫轴。

## 校准顺序：Rabi 定面积，Ramsey 定相位，插门验转轴

**1｜共振与脉冲面积。** 每轮制备 $|0\rangle$，施加固定幅度和相位的方脉冲，用态选择读出重复估计 $P_1$。在理想共振时 $P_1(t)=\sin^2(\Omega t/2)$，扫描脉宽拟合得到 $t_\pi=\pi/\Omega$；用失谐扫描或下述 Ramsey 斜率校正工作频点。分别对同相、正交通道定幅，比较同脉宽的拉比频率以校正增益。单独的拉比曲线不识别两路间的相位串扰和相位正负。每次记录逻辑态计数及初始装载/未检出；若报告的是有效读出条件下的 $P_1$，同时报告有效轮次比例，不把丢失算作 $|1\rangle$。

**2｜四相位 Ramsey 定相位。** 从 $|0\rangle$ 出发，参考 $R_0(\pi/2)$ 将矢量转到 $-y$；自由等待 $T$ 时，关驱动失谐记为 $\delta_f$，矢量绕 $+z$ 有符号转过 $\alpha=\delta_fT$（若有开光光移，$\delta_f$ 与脉冲内的 $\delta$ 不同）。末个半脉冲的实际轴角为 $\phi_a=\theta+\epsilon$，其中 $\theta$ 是指令相位，$\epsilon$ 是相对参考脉冲的固定偏置。此时末脉冲后的 $z$ 分量为 $-\cos(\phi_a-\alpha)$。在脉冲经共振校准、且相位扫描可视为等幅等步进时，计入读出基线 $B$ 和半峰峰值 $A>0$，有

$$
\begin{aligned}
P_1(\theta,T)&=B+A\cos(\theta-\beta),\\
\beta&=\delta_fT-\epsilon.
\end{aligned}
$$

理想时 $B=A=1/2$；例如 $T=0$、$\epsilon=0$、$\theta=0$ 时，两次同轴半脉冲合成一次翻转。取 $\theta$ 为 $0,\pi/2,\pi,3\pi/2$，分别记估计值为 $p_0,p_{90},p_{180},p_{270}$，作差得到干涉的两路正交信号（不同于驱动包络 $I,Q$）：

$$
\begin{aligned}
D_c&=p_0-p_{180}=2A\cos\beta,\\
D_s&=p_{90}-p_{270}=2A\sin\beta,\\
\beta&=\operatorname{atan2}(D_s,D_c)\pmod{2\pi}.
\end{aligned}
$$

扫描 $T$，在相邻点相位能可靠展开、有可辨条纹对比度的范围内，斜率给 $\delta_f$，截距给 $-\epsilon$（模 $2\pi$）。对固定偏置，目标轴 $\phi_\star$ 对应指令 $\theta=\phi_\star-\epsilon$。若怀疑 I/Q 增益失配、非正交或符号反了，先用同一相干参考链的**已知分析相位**做四点扫描，再逐一把待测的正负 I、Q 半脉冲放到首脉冲位置。若其实际轴角为 $\phi_{\rm test}$，差分得到的是 $\beta=\phi_{\rm test}+\delta_fT$；扣除自由演化后检查四个轴间隔与方向，不能用一个共同偏置掩盖非正交。若参考链自身也未知，先建立已知相对相位的分析链再做此检验。

**3｜插门区分两条轴。** 除基态翻转对照外，用参考 $X$ 半脉冲将北极送到 $-y$，插入待验的 $\pi$ 脉冲，再接同相参考 $X$ 半脉冲；保持间隔误差可忽略或已补偿。若待验是 $Y$ 门，中间一步不改变 $-y$，末态为 $|1\rangle$；若是 $X$ 门，中间一步把 $-y$ 反到 $+y$，末态为 $|0\rangle$。这个对照能区分理想 $X/Y$ 轴及暴露部分误差，不等同于完整门保真度测量。

## 公开实验：用拉曼相位控制铷原子的旋转轴

R. Lin 等在 **Nature 649, 872–879 (2026)** 报道了中性 $^{87}\mathrm{Rb}$ 阵列的容错架构实验。[论文及方法（DOI：10.1038/s41586-025-09848-5）](https://doi.org/10.1038/s41586-025-09848-5)的 “Single-qubit rotations” 一节明确描述：调节全局拉曼光束的频率分量间相对相位，即可选择 $XY$ 平面内的旋转轴。它对应图 1 中从原子处拍频相位到赤道轴的那一步；其电子学相位符号不必与本文约定相同。公开研究中，K. Singh 等也在 [PRX Quantum 6, 020334 (2025)](https://doi.org/10.1103/PRXQuantum.6.020334) 的中性原子微波旋转实验中用同相与正交调制控制幅度和相位。图 2 是由本文约定推导的通用校准方案，不是上述设备的操作记录。
