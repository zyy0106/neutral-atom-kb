原子发出一个光子后，离开的是某个内部激发态，并不一定离开了阱。经典偶极子用「储能 ÷ 周期平均辐射功率」给出能量衰减时间；量子理论用各辐射分支的 Einstein $A$ 系数给出激发布居寿命。脉冲后的荧光计数测的是布居衰减；对下态稳定、没有额外退相干的孤立谱线，同一个衰减率也决定自然全宽。

![图 1：振荡偶极向真空辐射；量子上态可向多个下态跃迁，布居指数衰减对应单支洛伦兹谱的自然全宽。](figures/radiative-lifetime-linewidth-principle.png)

![图 2：短脉冲准备上态，以同步信号记录光子到达延迟，用离共振本底与仪器响应拟合寿命，再换算自然线宽。](figures/radiative-lifetime-linewidth-workflow.png)

## 1. 三个观测量，三个定义

把原子放在坐标原点，经典偶极沿 $z$ 轴振荡；径向远场方向与 $+z$ 的夹角为 $\theta$。量子部分考虑静止、稀薄且无腔的原子，周围电磁场近似自由空间真空。上态为 $|u\rangle$，下态为 $|\ell\rangle$，该支跃迁角频率 $\omega_{u\ell}=(E_u-E_\ell)/\hbar$，普通频率为 $\nu_{u\ell}=\omega_{u\ell}/(2\pi)$。脉冲实验取有效激发结束为 $t=0$；$P_u(t)$ 表示仍在上态的概率，$T_1$ 是布居衰减到初值 $1/e$ 的时间，$\Gamma_u=1/T_1$ 的单位为 $\mathrm{s}^{-1}$。谱的半高全宽（FWHM）另记为 $\Delta\omega_{\mathrm{nat}}$（$\mathrm{rad/s}$）和 $\Delta\nu_{\mathrm{nat}}$（Hz），两者相差 $2\pi$。磁光阱（MOT）留存时间则由阱内原子数定义，见第 5 节。

## 2. 经典：偶极辐射如何带走振子能量

令质量为 $m$、电荷为 $q$ 的非相对论粒子在固定反电荷附近作一维简谐运动，$x(t)=a\cos(\omega_0t)$，其中 $a$ 是随耗散缓慢变化的**峰值**位移。电偶极矩 $\mathbf p(t)=qx(t)\hat{\mathbf z}$ 的峰值大小为 $p_0=|q|a$（$\mathrm{C\,m}$）。电偶极近似要求系统尺寸远小于辐射波长。远场振幅正比于 $\ddot{\mathbf p}$ 的横向分量，单位立体角功率正比于 $\sin^2\theta$；积分得到 SI 制的偶极拉莫尔功率。对一个周期平均并用 $\langle\cos^2(\omega_0t)\rangle=1/2$，得

$$
P(t)=\frac{|\ddot{\mathbf p}(t)|^2}{6\pi\epsilon_0c^3},
\qquad \overline P=\frac{p_0^2\omega_0^4}{12\pi\epsilon_0c^3}.
$$

这里 $\epsilon_0$ 为真空介电常数，$c$ 为真空光速。以 $E_{\mathrm{osc}}=m\omega_0^2a^2/2$ 表示振子机械能，周期平均能量守恒给出

$$
\begin{aligned}
\frac{dE_{\mathrm{osc}}}{dt}&=-\overline P=-\Gamma_{\mathrm{cl}}E_{\mathrm{osc}},\\
\Gamma_{\mathrm{cl}}&=\frac{q^2\omega_0^2}{6\pi\epsilon_0mc^3}.
\end{aligned}
$$

在 $\Gamma_{\mathrm{cl}}\ll\omega_0$ 的弱阻尼条件下，能量包络按 $e^{-\Gamma_{\mathrm{cl}}t}$ 衰减；由于能量正比于幅度的平方，位移和偶极振幅的包络则按 $e^{-\Gamma_{\mathrm{cl}}t/2}$ 衰减。$E_{\mathrm{osc}}/\overline P$ 因而给出能量的 $1/e$ 时间，而非振幅的 $1/e$ 时间。

## 3. 量子：跃迁偶极、分支与总速率

量子电偶极矩阵元 $\mathbf d_{\ell u}=\langle\ell|\hat{\mathbf d}|u\rangle$ 与 $\mathbf p$ 同单位，却不是经典振荡峰值。纯上态即使有 $\langle u|\hat{\mathbf d}|u\rangle=0$，也能通过 $\mathbf d_{\ell u}$ 与真空场耦合，跃迁为「下态 + 一个光子」。电偶极耦合为 $-\hat{\mathbf d}\cdot\hat{\mathbf E}$。把电磁场暂置于归一化体积 $V$ 中，单光子电场矩阵元的大小因子为 $\sqrt{\hbar\omega/(2\epsilon_0 V)}$；费米黄金律用 $V\,d^3\mathbf k/(2\pi)^3$ 数模式，且光子满足 $\omega=c|\mathbf k|$。对两个横向偏振求和再积分方向，给出 $8\pi|\mathbf d_{\ell u}|^2/3$；对光子频率作能量守恒积分，得到指定初末子态间的 Einstein 系数 [1]：

$$
A_{u\ell}=\frac{\omega_{u\ell}^3 |\mathbf d_{\ell u}|^2}{3\pi\epsilon_0\hbar c^3}.
$$

式中 $|\mathbf d_{\ell u}|^2$ 是矢量模平方，不是某一探测偏振的投影。对固定上态，若所有出口均为辐射，则总速率是各支之和；若还存在非电偶极辐射，也须把相应速率计入总和。无再激发和级联回填时，

$$
\begin{aligned}
P_u(t)&=P_u(0)e^{-\Gamma_u t},\\
\Gamma_u&=\sum_\ell A_{u\ell}, \qquad b_{u\ell}=\frac{A_{u\ell}}{\Gamma_u}.
\end{aligned}
$$

$A_{u\ell}$ 和 $\Gamma_u$ 都用 $\mathrm{s}^{-1}$；$b_{u\ell}$ 为无量纲分支比，且 $\sum_\ell b_{u\ell}=1$。选定一支收光时，理想光子产生率正比于 $A_{u\ell}P_u(t)$：分支改变计数幅度，拟合的斜率仍是总速率 $\Gamma_u$。使用能级平均的表列数据时，对等频的磁子态跃迁须对末子态求和、对初子态平均；若使用约化矩阵元，不能再把它当成单个子态的矢量模平方。

**经典与量子的系数何时相同？** 将同一个一维谐振子量子化，取第一激发态到基态的矩阵元 $|d_{01}|^2=q^2\hbar/(2m\omega_0)$，代入即得 $A_{10}=\Gamma_{\mathrm{cl}}$。这不是把 $p_0$ 随意取成 $|d_{01}|$，也不保证电子束缚于真实原子时仍是单位强度的振子。以电子电荷大小 $e$、质量 $m_e$ 为参考，对指定初末子态可定义有效因子 $f_{\mathrm{eff}}=2m_e\omega_{u\ell}|\mathbf d_{\ell u}|^2/(\hbar e^2)$；这支的 $A_{u\ell}$ 等于同频电子经典速率乘以 $f_{\mathrm{eff}}$。若改用无偏振、对下能级简并度 $g_\ell$ 平均的吸收振子强度 $f_{\ell u}$，则能级平均的发射系数满足 [1]：

$$
\overline A_{u\ell}=\frac{e^2\omega_{u\ell}^2}{2\pi\epsilon_0m_ec^3}
\frac{g_\ell}{g_u} f_{\ell u}.
$$

这里 $g_u$ 为上能级简并度。相对于同频电子的经典速率，能级平均的有效因子是 $3(g_\ell/g_u)f_{\ell u}$；因子 3 源自吸收振子强度定义中的各向同性平均。两种强度约定不能混用。

## 4. 为什么自然全宽等于速率，而不是速率的一半

对指定分支，若下态稳定且无额外退相干，发射场的单光子时间振幅正比于 $e^{-\Gamma_u t/2}e^{-i\omega_{u\ell}t}$（$t\ge0$）。场振幅的平方才与到达概率密度成正比，因此指数中的系数是 $\Gamma_u/2$。对时间振幅做傅里叶变换并取模平方，谱强度 $S(\omega)$ 为

$$
\begin{aligned}
S(\omega)&\propto\left|\int_0^\infty e^{-\Gamma_ut/2+i(\omega-\omega_{u\ell})t}\,dt\right|^2\\
&=\frac{1}{(\omega-\omega_{u\ell})^2+(\Gamma_u/2)^2}.
\end{aligned}
$$

半高点在中心两侧各 $\Gamma_u/2$，两点之差才是全宽：

$$
\Delta\omega_{\mathrm{nat}}=\Gamma_u,\qquad
\Delta\nu_{\mathrm{nat}}=\frac{\Gamma_u}{2\pi}=\frac{1}{2\pi T_1}.
$$

这里第一式是数值对应：角频率宽度以 $\mathrm{rad/s}$ 报告，布居速率以 $\mathrm{s}^{-1}$ 报告。$T_2$ 则是光学相干 $\rho_{u\ell}$ 的衰减时间，不是激发布居寿命。在指数相干衰减近似下，若下态也以速率 $\Gamma_\ell$ 失稳、另有纯退相干率 $\gamma_\phi$，则 $1/T_2=(\Gamma_u+\Gamma_\ell)/2+\gamma_\phi$，均匀线宽为 $\Delta\nu_{\mathrm{hom}}=1/(\pi T_2)$。只有下态稳定且无纯退相干时，才有 $T_2=2T_1$。多普勒、未分辨的多条跃迁和探测激光的线宽还会改变实测谱，不能直接代入自然线宽公式。

## 5. MOT 留存寿命数的是原子

停止装载而保持阱条件，记 $N_{\mathrm{MOT}}$ 为阱内原子数。若单体损失占主导且损失率系数 $\gamma_{\mathrm{loss}}$ 恒定，则 $dN_{\mathrm{MOT}}/dt=-\gamma_{\mathrm{loss}}N_{\mathrm{MOT}}$，故 $N_{\mathrm{MOT}}(t)=N_{\mathrm{MOT}}(0)e^{-\gamma_{\mathrm{loss}}t}$，留存寿命为 $1/\gamma_{\mathrm{loss}}$，例如由背景气体碰撞限制。若存在显著的双体损失，原子数一般不再是单指数。在冷却光下，一个仍留在阱内的原子可以反复吸收和自发辐射；每次辐射改变的是内部态，不等于一次原子损失。

## 6. 从脉冲荧光计数提取寿命

1. **准备并计时。** 用短脉冲激发选定上态，脉冲后关掉驱动与会再泵浦该态的光；用同步信号标定零点以及光路和电子学延迟。重复周期要比寿命和探测死时间足够长；在低单周期探测概率下积累到达延迟直方图，以减少先到光子优先被记录的堆积偏差。
2. **单独标定本底与仪器响应。** 无激发条件下测暗计数，并在接近相同光路与功率的离共振条件下测同步散射；必要时在共振数据前后夹测。用足够短的参考脉冲测得系统的归一化时间响应 $R(t)$，包括探测器抖动和计时电子学；若激发脉冲不够短，还须计入其时形。计时箱宽只是采样间隔，不是实际时间分辨率。
3. **拟合箱内期望计数。** 令 $H(t)$ 为阶跃函数，$C$ 为理想信号的初始计数率幅度，$B(t)$ 为按曝光归一的本底计数率。把连续模型积分到第 $i$ 个时间箱 $[t_i,t_{i+1}]$：

   $$
   \begin{aligned}
r_{\mathrm{sig}}(t)&=C\,(R*[H e^{-t/T_1}])(t),\\
\mu_i&=\int_{t_i}^{t_{i+1}}[r_{\mathrm{sig}}(t)+B(t)]\,dt.
\end{aligned}
   $$

   星号表示时间卷积，$r_{\mathrm{sig}}$ 是仪器记录的信号计数率。在低探测概率下，可按 Poisson 计数拟合原始直方图并纳入本底数据的不确定度。若只拟合尾部，应改变起始箱和终止箱，确认寿命对早期散射和后段本底不敏感，并检查残差是否出现振荡或长尾。改变密度可排查光子被再吸收后二次发射造成的辐射俘获。
4. **换算并交叉检查。** 先用 $1/(2\pi T_1)$ 得到自然全宽及其不确定度。若另作光谱扫描，应在同一跃迁上校准频率轴并评估功率展宽、多普勒、激光频噪和未分辨分量；弱探测极限下提取的自然宽度才可与时域推算值比较。

## 7. 实例：锶 461 nm 线的时域测量

Puljić 等人在 2025 年对**热中性锶原子束**作了直接寿命测量 [2]。他们以约 461 nm 的飞秒脉冲激发 $5s5p\,{}^1P_1$，以时间相关单光子计数记录荧光，前后各测一次离共振本底。论文式 (3) 给出 $T_1=(5.216\pm0.006_{\mathrm{stat}}\pm0.013_{\mathrm{sys}})\,\mathrm{ns}$；这里采用与表 I 的系统误差 0.25% 一致的式 (3)。以稳定的 $5s^2\,{}^1S_0$ 为下态；论文另给出通往 $5s4d\,{}^1D_2$ 的弱分支比 $4.9\times10^{-5}$。即使只收主线光子，仍用上态**总**衰减率换算孤立主线的自然全宽：

$$
\Delta\nu_{\mathrm{nat}}=30.513\,\mathrm{MHz}.
$$

这是**由寿命推得**的全宽，不是论文直接测得的扫描谱宽。按 $\sigma_{\Delta\nu}=\Delta\nu_{\mathrm{nat}}\sigma_{T_1}/T_1$ 分别传播，得到统计不确定度 0.035 MHz、系统不确定度 0.076 MHz。论文的 66.025 ns 计时窗分成 4096 箱，复算得每箱 16.12 ps，约为一个寿命的 $0.31\%$；但暗计数占主导前，反射散射光可持续约 7.5 ns，已超过一个寿命，因此细分箱不能替代本底控制。图 5 的零密度外推为 $5.211\,\mathrm{ns}$，比式 (3) 的中心值低约 $0.096\%$，与再吸收使表观衰减变慢的方向一致，也复现了表 I 的辐射俘获误差量级。

## 参考资料

1. NIST Atomic Spectroscopy Compendium，*Spectral Lines: Selection Rules, Intensities, Transition Probabilities, Values, and Line Strengths*，式 (17)–(19)。用于核对 SI 制电偶极速率及振子强度的简并度约定。
2. I. Puljić, A. Cipriš, D. Aumiler, T. Ban, N. Šantić, *Lifetime measurement of the 5s5p ¹P₁ state in strontium*, **Physical Review A 111**, 032809 (2025)，式 (3)、表 I、图 5。[DOI](https://doi.org/10.1103/PhysRevA.111.032809)。
