磁光阱（MOT）先收集并预冷原子，光学偶极阱（ODT）再把原子留在近似保守的势阱里；选择性移走高能原子，并靠碰撞重新热化，可以在原子数下降的同时提高相空间密度。预测玻色–爱因斯坦凝聚（BEC）要问：给定温度，阱的激发态最多能容纳多少粒子？检验则看自由飞行（TOF）图像中，宽热云之上是否出现随冷却而增长的凝聚组分。

![物理原理：对射冷却光与磁场收集原子，交叉偶极阱俘获并蒸发高能尾；激发态容量饱和后基态宏观占据](figures/trapped-bec-threshold-principle.png)

![技术路线：逐点改变蒸发终点，记录功率及关阱成像时序，扫描飞行时间并拟合双模分布，对照阱内临界温度](figures/trapped-bec-threshold-workflow.png)

## 1. 从收集到可计算的势阱

MOT 的近共振对射光提供速度阻尼；磁场梯度通过塞曼位移使偏心的原子受到指向中心的净光力。常规 MOT 持续散射光子，是耗散系统；反冲加热、光子再吸收及光致碰撞等可限制它能达到的相空间密度，不能把 MOT 的回复力当成平衡谐振势，再直接代入凝聚临界公式。装载 ODT 时先让冷云和远失谐红光的焦区重叠，再撤掉 MOT 光和梯度。相对逃逸能足够低的原子留在 ODT 中；装载率还取决于云的空间尺寸、速度分布及开关时序。[1,2]

在 ODT 最低点取原点，$x,y,z$ 是势能曲率的三条主轴。设 $m$ 是单原子质量，$N$ 是同一内态的玻色原子数，$T$ 是热化后温度；势阱深度 $U_0$ 是从最低点到最低逃逸通道的能量差（可能受重力倾斜影响）。在阱底附近，单粒子哈密顿量为

$$
H=\frac{p^2}{2m}+\frac{m}{2}\sum_{i=x,y,z}\omega_i^2 x_i^2.

$$

$\omega_i=2\pi f_i$ 是角频率，$f_i$ 以 Hz 计，$\bar\omega$ 是三轴几何平均，即 $(\omega_x\omega_y\omega_z)^{1/3}$。下文**理想阈值模型**假定单组分、热平衡、相互作用对热力学可忽略，且 $\hbar\omega_i\ll k_{\mathrm B}T$ 对三轴都成立；等效谐振阱须足够深，使截断和非谐性对热云统计的影响可忽略。这里 $\hbar=h/(2\pi)$，$h$、$k_{\mathrm B}$ 分别为普朗克和玻尔兹曼常数。碰撞可负责建立平衡，并不要求其对临界温度的修正可观；若有轴冻结、有限粒子数效应、显著相互作用或浅阱截断，应改用相应模型。[3,4]

## 2. 蒸发为何能越过阈值：相空间密度

降低 ODT 功率可降低逃逸门槛；高能原子优先离开，弹性碰撞重新填充高能尾，使剩余云在更低温度重新平衡。降功率通常也减小 $\bar\omega$，阱松开会降低密度和碰撞率。因而不能只看 $T$：每个终点都要重新估计 $N,T,\bar\omega$。若降深比热化快，或末段碰撞率太低，瞬时云宽不一定代表平衡温度。[2]

热德布罗意波长 $\lambda_T=h/\sqrt{2\pi m k_{\mathrm B}T}$ 衡量热运动下的量子长度；阱底热组分的局域相空间密度是 $D_{\mathrm{th}}=n_{\mathrm{th}}(0)\lambda_T^3$，其中 $n_{\mathrm{th}}(0)$ 为峰值**三维**热原子数密度。稀薄经典区有 $n(\mathbf r)=n(0)\exp[-U(\mathbf r)/(k_{\mathrm B}T)]$；对三个方向的高斯密度积分并乘上 $\lambda_T^3$，得到常用的全局简并指标

$$
\mathcal D=N\left(\frac{\hbar\bar\omega}{k_{\mathrm B}T}\right)^3 .
$$

在经典极限 $\mathcal D\simeq D_{\mathrm{th}}$；在阈值附近两者不能混用。对半经典理想气体，在凝聚前用逸度 $s=\exp(\mu/k_{\mathrm B}T)$（化学势 $\mu$ 以基态能量为零）参数化，有 $\mathcal D=g_3(s)$、$D_{\mathrm{th}}=g_{3/2}(s)$；$g_a(s)=\sum_{j=1}^\infty s^j/j^a$。前者对整个阱的相空间积分，后者只在阱底对动量积分，故幂次不同。趋近凝聚时 $s\to1^-$，对应 $\mathcal D_c=\zeta(3)\simeq1.202$ 和 $D_{\mathrm{th},c}=\zeta(3/2)\simeq2.612$。凝聚后不能把含凝聚核的峰值密度当成 $n_{\mathrm{th}}(0)$。[3]

## 3. 数激发态：临界温度和凝聚分数

把基态单独计数。束缚能级相对基态的能量为 $E=\sum_i\hbar\omega_i n_i$，其中 $n_i$ 为非负整数，且该能级公式作用于等效谐振谱。热能跨过许多能级时，可把格点数近似为第一卦限中满足 $\sum_i\hbar\omega_i n_i\le E$ 的四面体体积。其三轴截距为 $E/(\hbar\omega_i)$，故累计态数 $\mathcal N(E)\simeq E^3/[6(\hbar\bar\omega)^3]$，求导得到单位能量的态密度 $\rho(E)$：

$$
\rho(E)=\frac{E^2}{2(\hbar\bar\omega)^3}.
$$

激发态容量由玻色分布决定。把 $\rho(E)$ 乘以每态平均占据数并积分，在 $\mu\to0^-$ 时达到最大值。用 $u=E/(k_{\mathrm B}T)$ 并展开 $1/(e^u-1)=\sum_{j\ge1}e^{-ju}$，积分 $\int_0^\infty u^2 e^{-ju}\,\mathrm du=2/j^3$，得到

$$
N_{\mathrm{ex,max}}(T)=\zeta(3)\left(\frac{k_{\mathrm B}T}{\hbar\bar\omega}\right)^3.
$$

令 $N=N_{\mathrm{ex,max}}(T_c)$ 得到临界温度；在 $T<T_c$ 时，超出容量的粒子进入基态，形成宏观占据 $N_0$：[3,4]

$$
T_c=\frac{\hbar\bar\omega}{k_{\mathrm B}}\left(\frac{N}{\zeta(3)}\right)^{1/3}.
$$

$$
\frac{N_0}{N}\simeq 1-\left(\frac{T}{T_c}\right)^3\quad(T<T_c).
$$

$T\ge T_c$ 时模型没有宏观凝聚组分。这里的 $T^3$ 来自三维**谐振**阱的态密度，不可移植到均匀气体。例：假定某个终点 $N=10^5$，三轴频率为 $(60,90,150)\,\mathrm{Hz}$，则 $\bar\omega/(2\pi)\simeq93.2\,\mathrm{Hz}$、$T_c\simeq195\,\mathrm{nK}$；测得 $T=140\,\mathrm{nK}$ 时，理想预测 $N_0/N\simeq0.63$。这是算例；改变蒸发终点时不能沿用这个 $T_c$。[3,4]

## 4. 关阱看双模：用图像检验而非替代阈值

**1. 做端点扫描。** 重复制备，逐次改变蒸发终点；记录最终功率与保持时间。对每个终点用小振幅质心振荡等手段标定 $f_i$；若用参量加热，主共振在约 $2f_i$。给出各点 $N,T$ 的误差，并检查保持时间变化后读数是否稳定。

**2. 采集 TOF 图像。** 快速撤掉束缚，在飞行时间 $t$ 后取探测图、无原子参考图和暗场图。沿相机视线积分的面密度由校准后的光学厚度换算：弱探测、已扣暗场时 $\mathrm{OD}=-\ln(I/I_0)$，$I,I_0$ 分别为有、无原子的透射强度；实际需考虑饱和、失谐、内态以及有效截面。由像素面积积分求原子数。用多个 $t$ 检查云宽、重力位移和视场裁切。

**3. 在热翼测温，分离凝聚核。** 对经典热翼，沿与图像对齐的主轴 $i$ 的云宽平方，在弹道膨胀、初始位置与速度无相关时满足

$$
\sigma_i^2(t)=\sigma_i^2(0)+\frac{k_{\mathrm B}T}{m}t^2.
$$

扫描 $t^2$ 的斜率比只用一张图更能分辨初始大小和速度展宽。近简并时可用投影后的玻色热云模型替代全幅高斯；先约束热翼，再拟合中央剩余组分，分别对二维拟合密度积分得 $N_{\mathrm{th}},N_0$。弱相互作用但处于 Thomas–Fermi 区的凝聚核可用膨胀后投影的截断反抛物分布拟合；若不在该区，应选相应的膨胀模型。在相互作用显著影响凝聚核膨胀时，不能用它的宽度反推热云温度。[4,5]
**4. 看一串点，而不只看尖峰。** 在高于阈值的热云作单组分对照；低温端比较双组分与单热云拟合的残差及其对拟合窗和成像分辨率的敏感性。检查 $N_0/(N_{\mathrm{th}}+N_0)$ 是否在 $T/T_c$ 约为 1 处起始、随后随降温增加，并与理想曲线和测量误差比较。只见亮中心不能排除近简并热云、光学厚度饱和或背景误差；膨胀的各向异性可作互证，但并不是所有阱中都必须出现。[4,5]

## 5. 激光也能直接跨过凝聚阈值

蒸发是常用路线，不是凝聚的必要条件。Xu 等于 2024 年报道，在将 $^{87}\mathrm{Rb}$ 从 MOT 装进微米尺度 ODT 的过程中，约 $40\,\mathrm{ms}$ 的偏振梯度冷却（PGC）可在局部凹阱中产生约 250 个凝聚原子。TOF 双模拟合得到的凝聚分数最高约 11%，窄核膨胀远慢于热云且呈各向异性。装载后恒深热化阶段仍观察到自然蒸发，作者认为并非主要冷却机制；这不是靠强制降阱深冷到凝聚的标准路线。[6]

这套方案改变了两个环节：压缩装载末段弱化再泵浦以减少散射，并把冷却光调至相对于所用跃迁蓝失谐的 PGC 区间；与此同时，微偏离物镜光轴的俘获光形成带微结构的 ODT。作者把局域凝聚归因于干涉产生的小凹阱：热云向更深的局部势阱聚集，在不必让整个热云都达到简并的情况下提高局部相空间密度。正入射且没有引入微结构时只见热云；另用空间光调制器引入微结构后恢复凝聚，支持这一解释。这个例子不是普通耗散 MOT 中直接凝聚，也不是拿全阱平均曲率就能预测的单一平滑谐振阱。[6]

## 参考文献

1. Raab 等，*Trapping of Neutral Sodium Atoms with Radiation Pressure*, Phys. Rev. Lett. **59**, 2631 (1987)，[DOI](https://doi.org/10.1103/PhysRevLett.59.2631)。MOT 的初始实验。
2. Luiten、Reynolds 与 Walraven，*Kinetic theory of the evaporative cooling of a trapped gas*, Phys. Rev. A **53**, 381 (1996)，[DOI](https://doi.org/10.1103/PhysRevA.53.381)。高能截断与再热化的动力学模型。
3. Ketterle 与 van Druten，*Bose-Einstein condensation of a finite number of particles trapped in one or three dimensions*, Phys. Rev. A **54**, 656 (1996)，[DOI](https://doi.org/10.1103/PhysRevA.54.656)。离散谱与半经典极限。
4. Ensher 等，*Bose-Einstein Condensation in a Dilute Gas: Measurement of Energy and Ground-State Occupation*, Phys. Rev. Lett. **77**, 4984 (1996)，[DOI](https://doi.org/10.1103/PhysRevLett.77.4984)。测量基态占据与温度，并与有限粒子数和相互作用修正比较。
5. Anderson 等，*Observation of Bose-Einstein Condensation in a Dilute Atomic Vapor*, Science **269**, 198–201 (1995)，[DOI](https://doi.org/10.1126/science.269.5221.198)。转变时出现窄速度峰及各向异性。
6. Xu、Šumarac、Qiu 等，*Bose-Einstein Condensation by Polarization Gradient Laser Cooling*, Phys. Rev. Lett. **132**, 233401 (2024)，[DOI](https://doi.org/10.1103/PhysRevLett.132.233401)。激光冷却跨阈值的原始实验（特别见图 1–3）。
