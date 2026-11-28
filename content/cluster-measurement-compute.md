在基于测量的量子计算（MBQC）中，先用受控相位门把相邻比特纠缠起来，再通过局部测量把逻辑态送到下一站，同时对它施加一个门。第一次测量虽给出随机读数，却也告诉我们该怎样选第二次的测量角；这样四条分支都执行同一个目标门，输出只相差一个已知的 Pauli 算符。

![两站点与三站点簇态链：左端输入，经预先施加的 CZ 连边和局部测量，逻辑态转移到未测的右端](figures/cluster-measurement-compute-principle.png)

![三站点测量时序：先测站点 1，按读数选择站点 2 的角度，在站点 3 保留量子输出并记录 Pauli 框架](figures/cluster-measurement-compute-workflow.png)

## 1. 链怎么接，测量角怎么记

从左到右编号 $1,2,3$。站点 1 放归一化输入 $|\psi\rangle=a|0\rangle+b|1\rangle$，其余站点从 $|+\rangle=(|0\rangle+|1\rangle)/\sqrt 2$ 出发。每条邻接边施加 $CZ=\operatorname{diag}(1,1,1,-1)$，只给相邻两比特的 $|11\rangle$ 分量加负号。令输入也为 $|+\rangle$ 就得到通常的线性簇态；保留任意输入则可检验这段链实现的门。两条边上的 $CZ$ 对易，可在测量前制备。这里的传送指逻辑态从一个站点转到另一个站点，不是移动粒子。

全文用 $B(\theta)$ 表示下列二元投影测量（$\theta$ 以弧度计）：

$$
|b_s(\theta)\rangle=\frac{|0\rangle+(-1)^s e^{-i\theta}|1\rangle}{\sqrt 2},\qquad s\in\{0,1\}.
$$

$s$ 是读数，分别对应测量算符 $\cos\theta\,X-\sin\theta\,Y$ 的 $+1,-1$ 本征值；所以在 Bloch 球赤道上，测量轴相对 $+X$ 的有向方位角是 $-\theta$。令 $X,Y,Z$ 为三个 Pauli 算符，$H$ 为 Hadamard 门，$R_z(\theta)=e^{-i\theta Z/2}$，并简记 $J(\theta)=H R_z(\theta)$（先转动，再施加 $H$）。

## 2. 两站点：一次测量就是一次带门的传态

第一条边把输入与右邻制备成 $a|0\rangle|+\rangle+b|1\rangle|-\rangle$，其中 $|-\rangle=Z|+\rangle$。在站点 1 测 $B(\alpha)$，取得 $s_1$ 时，站点 2 的**未归一化**态是

$$
\begin{aligned}
{}_1\langle b_{s_1}(\alpha)|\,CZ_{12}(|\psi\rangle_1|+\rangle_2)
&=\frac{a|+\rangle+(-1)^{s_1}e^{i\alpha}b|-\rangle}{\sqrt 2}\\
&=\frac{e^{i\alpha/2}}{\sqrt 2}\,X^{s_1}J(\alpha)|\psi\rangle.
\end{aligned}
$$

负号在输出的 $|+\rangle,|-\rangle$ 基底中由 $X$ 实现，因为 $X|\pm\rangle=\pm|\pm\rangle$。每个分支的概率都是 $1/2$；归一化并略去全局相位后，目标门与实际输出之间只差 $X^{s_1}$。这个由读数决定的算符是 **Pauli 副产物（byproduct）**，并非未知误差。无需只保留 $s_1=0$ 的轮次：可以施加逆算符，也可以记录它，在后续操作中换算。这份记录就是 Pauli 框架。[1,2]

## 3. 三站点：第二个角为什么要变号

目标是在站点 3 得到 $J(\beta)J(\alpha)|\psi\rangle$。由于 $CZ_{23}$ 与站点 1 的投影作用在不同站点，计算时可先写出第一跳的输出，再把它接进第二跳，即使两条边已物理制备好。设第二站实际使用 $B(\beta')$，读数为 $s_2$。关键是 $ZX=-XZ$ 和 $HX=ZH$，所以

$$
J(\beta')X^{s_1}=Z^{s_1}J\!\left((-1)^{s_1}\beta'\right).
$$

也就是说，第一跳留下的 $X$ 会反转第二跳的旋转角；经 $H$ 后它变成输出端的 $Z$。取 $\beta'=(-1)^{s_1}\beta$，这一反号恰被抵消。略去全局相位，站点 3 的归一化条件态为

$$
|\psi_{\mathrm{out}}\rangle=X^{s_2}Z^{s_1}J(\beta)J(\alpha)|\psi\rangle.
$$

乘回未归一化因子 $e^{i(\alpha+\beta')/2}/2$ 可得该分支的完整投影振幅。这里记的是实际态左侧的副产物；要物理纠正，应乘其逆 $Z^{s_1}X^{s_2}$。若只需最终读数，也可用框架换算测量：例如输出测 $Z$ 时，只有 $X^{s_2}$ 会翻转读数。如果第二次固定用 $\beta$，对一般的 $\beta$，$s_1=1$ 分支即使移除上述 Pauli，仍会执行 $J(-\beta)$ 而不是 $J(\beta)$。因此经典前馈不只是事后记账：它在一般角度下决定了实际施加的门。[1,2]

因为 $H R_z(\beta)H=R_x(\beta)=e^{-i\beta X/2}$，两跳实现的是 $R_x(\beta)R_z(\alpha)$。继续串接可合成任意单比特门；这条链始终只承载一条逻辑线。要做到通用多比特计算，还要在两条逻辑线之间实现纠缠操作，例如在簇态资源里增加跨线的 $CZ$ 边。[1]

## 4. 末端测 $Z$ 不等于再做一次传态

若在应保留的输出（站点 3）右侧再接一个 $|+\rangle_4$，并对站点 4 测计算基 $Z$，记结果为 $m=0,1$。对任意三站点计算得到的条件态 $|\chi\rangle_3$，末边的作用是

$$
{}_4\langle m|\,CZ_{34}(|\chi\rangle_3|+\rangle_4)
=\frac{1}{\sqrt 2}Z_3^m|\chi\rangle_3.
$$

$Z$ 读出与末边 $CZ$ 对易，因而等效为删去第 4 站、给第 3 站的框架多记一个 $Z^m$（须保留 $m$）。它不增加一个 $J$ 门，也不把逻辑态送到第 4 站。若前一站也测量，使用 $B(\theta)$，这个 $Z^m$ 只翻转其结果标签，因为 $\langle b_s(\theta)|Z^m=\langle b_{s\oplus m}(\theta)|$，其中 $\oplus$ 是模二加法。Drmota 等的实验正是利用末端 $Z$ 读出与最后一条 $CZ$ 边的对易性，把实验等效为短一站的簇态计算。此时从联合读数提取运算结果，不是把末节点的随机位单独当成门的输出，也没有留下图 1 中那样可继续使用的量子态。[3]

## 5. 逐分支数值核对（理想模型）

取 $\alpha=0.37$、$\beta=0.83$（弧度）。直接在计算基中构造各边的对角 $CZ$ 矩阵并收缩实际测量基矢，得到每个分支从输入到输出的 $2\times2$ 矩阵；逐元素与解析式比较，包含全局相位和概率因子。用 $|\psi\rangle=\sqrt{0.3}|0\rangle+e^{0.61i}\sqrt{0.7}|1\rangle$ 计算分支概率，并比较**固定第二角**时移除表中 Pauli 后的输出与目标态的保真度（归一化态内积模方）。表中 $I$ 是恒等算符。

| $s_1s_2$ | 自适应角 $\beta'$（弧度） | 输出副产物 | 概率 | 固定角保真度 |
| :---: | ---: | :---: | ---: | ---: |
| $00$ | $+0.83$ | $I$ | 0.25 | 1.000000 |
| $01$ | $+0.83$ | $X$ | 0.25 | 1.000000 |
| $10$ | $-0.83$ | $Z$ | 0.25 | 0.597382 |
| $11$ | $-0.83$ | $XZ$ | 0.25 | 0.597382 |

一步的两个分支各为 $0.50$；自适应两步的四个分支经纠正都与目标态一致。附加末端 $Z$ 测量时，八个联合分支各为 $0.125$，与左乘 $Z^m/\sqrt 2$ 的解析式一致。三组分支矩阵的最大元素绝对误差分别为 $6.21\times10^{-17}$、$1.24\times10^{-16}$、$2.78\times10^{-17}$，是浮点舍入量级，不是实验误差。

## 原始文献与实验对应

1. **原始方案：** R. Raussendorf、H. J. Briegel，*A One-Way Quantum Computer*，Phys. Rev. Lett. **86**, 5188（2001），[DOI](https://doi.org/10.1103/PhysRevLett.86.5188)。以预制簇态、局部测量及前馈实现量子线路；跨线结构提供多比特门。
2. **传态推导：** A. M. Childs、D. W. Leung、M. A. Nielsen，*Unified derivations of measurement-based schemes for quantum computation*，Phys. Rev. A **71**, 032318（2005），[DOI](https://doi.org/10.1103/PhysRevA.71.032318)。用单比特传态构造簇态测量门；本文按上面的角度符号重写。
3. **离子与光子实验：** P. Drmota 等，*Verifiable Blind Quantum Computing with Trapped Ions and Single Photons*，Phys. Rev. Lett. **132**, 150604（2024），[DOI](https://doi.org/10.1103/PhysRevLett.132.150604)。图 2、4 展示线性簇态上的自适应一、两步操作；实验用已制备输入和末端 $Z$ 读出的条纹检验运算，不是对任意输入做开放量子输出的过程层析。
4. **中性原子实验对照：** D. Bluvstein 等，*A fault-tolerant neutral-atom architecture for universal quantum computation*，Nature **649**, 39–46（2026 卷期，2025 年在线发表），[DOI](https://doi.org/10.1038/s41586-025-09848-5)。图 6c、g 在可重构阵列上用编码逻辑比特构建时间方向的一维簇态，并测量逻辑关联和稳定子误差关联，检验逻辑信息传播。这是编码层的对应实例，不是上表裸比特任意角门的实测。
