两只极性分子各占一个光镊，不必相撞也能交换一份转动激发：一只从 $|1\rangle$ 降到 $|0\rangle$，另一只同时升上去。驱动这个过程的是两态之间的**电跃迁偶极矩**；交换速率随距离和取向而变。检验这条物理链需要两种读数：时间扫描测到布居振荡，分析脉冲加联合读出则检验两条振幅之间是否保留了能产生 Bell 纠缠的相干性。

![双光镊中的 CaF 转动量子比特、量子化轴与分子连线、单激发交换和理想布居](figures/molecular-dipolar-exchange-principle.png)

*图 1｜双分子交换的物理图。光传播方向仅为示意，光镊与分子不按比例；红蓝能级箭头表示同时发生的两次内部态跃迁，不是永久偶极的朝向。曲线为从 $|01\rangle$ 出发的理想共振模型，不是实验数据。*

![CaF 光镊从装载、合拢、微波脉冲到荧光读出及两种数据分析的技术路线](figures/molecular-dipolar-exchange-workflow.png)

*图 2｜按 Holland 等 [1] 的 CaF 实验绘制。该实验从 $|11\rangle$ 出发，用两次全局 $\pi/2$ 脉冲将交换动力学映射成可读布居；它不是直接制备图 1 的 $|01\rangle$。两条分析曲线均为理想示意。*

## 1. 两只分子共用哪一条跃迁？

既然交换强弱取决于分子相距多远、朝哪个方向，先把两只光镊和量子化轴放在同一套坐标中。以光镊 A 的阱心为原点，A、B 分别束缚一只分子。固定位置近似下，$\mathbf r=\mathbf r_B-\mathbf r_A$ 从 A 指向 B，$r=|\mathbf r|$，$\hat{\mathbf r}=\mathbf r/r$。偏置磁场定义量子化轴 $\hat{\mathbf z}$，$\cos\theta=\hat{\mathbf z}\cdot\hat{\mathbf r}$；$\theta$ 不是光束与偏置场的夹角。两比特按 A、B 排序，$|01\rangle=|0\rangle_A|1\rangle_B$。用 $\nu_A,\nu_B$ 表示各点位的转动跃迁频率（Hz），用 $\Delta=h(\nu_A-\nu_B)$ 表示两条跃迁的能量差。交换时间 $t$ 从耦合演化段开始计。

几何约定确定后，还要选出每只分子用来接收和释放这份激发的同一条跃迁。以公开的 CaF 实验 [1] 为例，两个态同属电子基态 $X^2\Sigma^+$ 和振动基态 $v=0$，用 $(N,J,F,m_F)$ 标记：

- $|0\rangle$: $(0,\tfrac12,1,0)$；
- $|1\rangle$: $(1,\tfrac12,0,0)$。

这组量子数之所以重要，是因为它决定哪一个电偶极分量能够连上这两个态。$N$ 是分子的转动角动量量子数，$J$ 含电子自旋但不含核自旋，$F$ 再计入核自旋，$m_F$ 是 $F$ 在量子化轴上的投影量子数。电偶极算符 $\hat{\mathbf d}$ 在空间反演下变号；没有显著直流电场混合宇称时，两个具有确定宇称的转动态各自满足 $\langle i|\hat{\mathbf d}|i\rangle=0$。这与 CaF 在分子自身坐标中有永久偶极并不矛盾。这里 $N=0$ 与 $N=1$ 宇称相反，非对角元 $\mathbf d_i=\langle 1_i|\hat{\mathbf d}_i|0_i\rangle$ 可以非零（此处 $i=A,B$）。$\Delta m_F=0$ 选出沿 $\hat{\mathbf z}$ 的球张量分量，即 $\pi$ 型跃迁。差分交流 Stark 位移可以把一个点位移出微波共振以便单点寻址 [2]；进入交换段时，则要让两点跃迁尽量共振。

## 2. 从偶极张量到交换矩阵元

两条跃迁的有效偶极方向确定后，就能写出它们隔空作用的能量。在分子尺寸远小于 $r$、$r$ 又远小于转动跃迁的约化波长的近场极限，两个分子的电偶极相互作用为

$$
V_{\mathrm{dd}}=\frac{\hat{\mathbf d}_A\!\cdot\!\hat{\mathbf d}_B-3(\hat{\mathbf d}_A\!\cdot\!\hat{\mathbf r})(\hat{\mathbf d}_B\!\cdot\!\hat{\mathbf r})}{4\pi\varepsilon_0 r^3}.
$$

从完整的偶极相互作用里，挑出一升一降这一条交换通道。$\varepsilon_0$ 是真空介电常数。取 $\langle10|V_{\mathrm{dd}}|01\rangle$，A 取升跃迁矩阵元，B 取降跃迁矩阵元（因此 B 的向量要复共轭），得到能量单位的交换矩阵元 $K$：

$$
K=\frac{\mathbf d_A\cdot\mathbf d_B^*-3(\mathbf d_A\cdot\hat{\mathbf r})(\mathbf d_B^*\cdot\hat{\mathbf r})}{4\pi\varepsilon_0 r^3}.
$$

对前文选定的 CaF 跃迁，向量投影可以化成一个简单的夹角因子。相同 CaF 编码、共同量子化轴、两点采用同一态相位约定时，$\mathbf d_A=\mathbf d_B=d_\pi\hat{\mathbf z}$，其中 $d_\pi$ 是跃迁偶极的复振幅（SI 单位为 $\mathrm{C\,m}$），于是

$$
K=\frac{|d_\pi|^2}{4\pi\varepsilon_0 r^3}\bigl(1-3\cos^2\theta\bigr).
$$

这个夹角因子直接告诉我们，怎样摆放光镊能加强、减弱甚至关掉交换。在这个模型下，$\theta=90^\circ$ 的系数为 $+1$，$0^\circ$ 为 $-2$，约 $54.7^\circ$ 为零；固定取向和跃迁，距离翻倍则 $|K|$ 降为八分之一。夹角因子要从**所选跃迁**推导，不能直接套给任意编码。例如，两点若都选同一圆偏振跃迁，$\mathbf d_i=d_\perp(\hat{\mathbf x}+i\hat{\mathbf y})/\sqrt2$（$\hat{\mathbf x},\hat{\mathbf y}$ 为垂直于量子化轴的正交单位矢量），代入通式得到 $1-\tfrac32\sin^2\theta$，是上述 $\pi$ 型因子的 $-1/2$ 倍。混合偏振时须用实际的向量矩阵元。

## 3. 振荡的频率、振幅和相位

知道矩阵元有多强之后，还要看它怎样在有限的能级空间里推动布居变化。交换段关闭连续转动驱动；若耦合远弱于转动跃迁能量，双升、双降项快速转动而平均掉；附近其他跃迁也须充分失谐，才能把动力学截断在这两个逻辑能级内。在 $\{|01\rangle,|10\rangle\}$ 中扣去平均能量，有

$$
H_1=\begin{pmatrix}-\Delta/2 & K^*\\ K & \Delta/2\end{pmatrix}.
$$

这个两态模型把两种作用分开了：对角项让两态失谐，非对角项才在它们之间搬运激发。两个非对角元互为复共轭；交换保留总激发数；对实数 $K$，交换项也可写作 $(K/2)(X_A X_B+Y_A Y_B)$，其中 $X_i,Y_i$ 是单分子逻辑态上的 Pauli 算符。这就是 XY 自旋交换。它在两个积态之间转移振幅，与利用里德伯阻塞积累条件相位的原子 CZ 门不同。共振时，以图 1 的 $K>0$ 为例，从 $|01\rangle$ 出发，

$$
\begin{aligned}
|\psi(t)\rangle&=\cos(Kt/\hbar)|01\rangle
 -i\sin(Kt/\hbar)|10\rangle,\\
P_{10}(t)&=\sin^2(Kt/\hbar).
\end{aligned}
$$

把两点调到共振时，可以直接从布居的振荡周期读出耦合强度。$\hbar=h/(2\pi)$。共振布居的振荡频率为 $f_{\mathrm{ex}}=2|K|/h$，周期 $T=1/f_{\mathrm{ex}}$。在 $T/4$，两振幅等大、相差 $-\pi/2$，形成单激发 Bell 态；在 $T/2$，激发完全转移。反转 $K$ 的符号不会改变布居，但会反转相对相位。在失谐不为零时，令 $E=\sqrt{|K|^2+(\Delta/2)^2}$，则

$$
P_{10}(t)=\frac{|K|^2}{E^2}\sin^2(Et/\hbar).
$$

相比于共振，失谐不仅改变振荡频率，还让转移不再完全；提取 $|K|$ 应独立标定两点频差，或联合拟合振幅和频率。实际轨道运动、点位抖动会让 $r,\theta$ 随时间变，导致不同实验轮次积累不同交换相位；探测损失和单体退相干则需要另外测量。只在计算基看到各一半的布居，无法区分纯 Bell 态和无相干的统计混合。

## 4. 一个可核对的工作点：CaF，1.93 μm

前面的模型给出距离与振荡时间的对应；现在把它代入一个实验工作点来核对量级。Holland 等 [1，图 3–4] 先从约 $4.20\,\mu\mathrm{m}$ 的阵列中准备两只 $|1\rangle$ 分子，再在约 $3\,\mathrm{ms}$ 内合拢至 $r=1.93(3)\,\mu\mathrm{m}$，且 $\theta=90^\circ$。论文把交换哈密顿量的非对角元写作 $J_{\mathrm{SE}}/2$（这里加下标以区别单分子角动量 $J$），故 $J_{\mathrm{SE}}=2K$，在该间距给出 $J_{\mathrm{SE}}/h\simeq43\,\mathrm{Hz}$，即 $K/h\simeq21.5\,\mathrm{Hz}$。理想共振模型因此给 $T\simeq23.3\,\mathrm{ms}$；图 1 的等幅点约 $5.8\,\mathrm{ms}$，图 2 的完整交换门演化约 $11.6\,\mathrm{ms}$。这些是按论文耦合换算的理想时间，不是另行量得的脉冲设定。

相比于直接从单激发态出发，这项实验先用微波制备含有单激发分量的叠加，再把累积相位读出来。图 2 的前一个全局 $\pi/2$ 脉冲在 $|11\rangle$ 上制备包含单激发分量的叠加；等待时施加 XY8 微波重聚焦（理想全局 $\pi$ 脉冲保留交换项），再加同轴 $\pi/2$ 脉冲，把单激发分量累积的相位变成末态布居。前后脉冲在这里都属于制备序列；测相干性时还需另加一个分析脉冲。按文献 [1] 式 (1) 的脉冲约定，$P_{11}(t)=\sin^2(Kt/2\hbar)$，所以这条 Ramsey 曲线的周期为 $2T$，并非图 1 的直接转移曲线。在 $t=T/2$，上述序列得到实验目标的偶宇称 Bell 态 $|\Phi\rangle=(|11\rangle+i|00\rangle)/\sqrt2$，与图 1 的单激发 Bell 态属于不同测量方案。

演化序列准备好目标态后，需要分别确定末态布居和两个振幅之间的相干性。随后拉开光镊，用态选择性荧光检测 $|1\rangle$；测 $P_{00}$ 的轮次先整体翻转再成像。暗点也可能是空阱、损失或漏检，不能直接当作逻辑 0。为测相干性，另扫末端分析 $\pi/2$ 脉冲的方位相位 $\phi$，由两点亮暗组合形成宇称（同亮或同暗计 $+1$，一亮一暗计 $-1$，再按轮次平均），拟合其 $2\phi$ 分量。在目标相位与条纹相符时，该分量的振幅 $C=2|\langle00|\rho|11\rangle|$ 与无分析脉冲时的布居给出

$$
F_\Phi=\langle\Phi|\rho|\Phi\rangle=\frac{P_{00}+P_{11}+C}{2}.
$$

把布居和相干性合成保真度后，就有了检验纠缠的量化标准。$\rho$ 是待测态的密度算符。任意可分态对指定 Bell 态的重叠不超过 $1/2$。论文在该工作点给出一组原始保真度 $0.524(6)$、仅校正探测后 $0.540(7)$、再校正制备误差后 $0.80(2)$；三种口径应分开，这也不是完整的两比特门过程保真度。对图 1 的单激发态则须测 $\langle01|\rho|10\rangle$（例如用局部基变换后做关联测量）；同相全局分析脉冲的 $2\phi$ 分量不直接测它。

## 5. 原始实验文献

若想比较各实验对交换的利用，可先读上面复算的 CaF 工作，再看其他分子平台如何把耦合变成门或更长寿命的纠缠。

1. C. M. Holland、Y. Lu、L. W. Cheuk，[On-demand entanglement of molecules in a reconfigurable optical tweezer array](https://doi.org/10.1126/science.adf4272)，*Science* **382**, 1143–1147（2023）。图 3 扫描间距并检验近似 $1/r^3$ 标度；图 4 给出上述工作点的 Bell 布居和宇称。
2. Y. Bao 等，[Dipolar spin-exchange and entanglement between molecules in an optical tweezer array](https://doi.org/10.1126/science.adf8999)，*Science* **382**, 1138–1143（2023）。独立用 CaF 测交换的角度依赖与符号，并展示单点寻址。
3. D. K. Ruttley 等，[Long-lived entanglement of molecules in magic-wavelength optical tweezers](https://doi.org/10.1038/s41586-024-08365-1)，*Nature* **637**, 827–832（2025）。用近魔术波长光镊减小 RbCs 的差分光移，在 $2.78(5)\,\mu\mathrm{m}$ 间距以赫兹量级交换制备 Bell 态；不能将其参数和 CaF 的工作点混用。
4. L. R. B. Picard 等，[Entanglement and iSWAP gate between molecular qubits](https://doi.org/10.1038/s41586-024-08177-3)，*Nature* **637**, 821–826（2025；2024 年在线）。用微波在 NaCs 的存储态和相互作用态之间转移以切换耦合，并测 iSWAP 的逻辑真值表。
5. S. S. Yu 等，[High-fidelity entanglement of polar molecules by dynamic geometric control](https://arxiv.org/abs/2607.13008)，arXiv:2607.13008（2026 年 7 月预印本）。用三维几何和位置回波减小 CaF 的交换退相干；报告 Bell 保真度 $0.976^{+0.008}_{-0.011}$，以通过制备和部分边带冷却后仍存活的分子为条件。
