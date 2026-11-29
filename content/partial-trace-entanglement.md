Bell 态和经典混合在任一单比特上都像一枚公平硬币，但只有前者在联合测量中保留相干性。理解这个差别的关键是：克罗内克积规定联合矩阵的块结构；偏迹从每个块中提取局部可观测的信息；冯·诺依曼熵量化缩减态的混合程度，只有在已知整体是双分纯态时，它才直接给出该分割的纠缠熵。

![联合密度矩阵的块结构、偏迹结果与区分两态的联合测量](figures/partial-trace-entanglement-principle.png)

*图 1｜两个理想态的解析对照。青框强调各个 $B$ 块内参与取迹的位置；橙色格是 Bell 态独有的相干项。两个边缘态相同，但 $X\otimes X$ 的期望值不同。*

![中性原子双比特层析：分析旋转、逐次成像、联合计数与重建](figures/partial-trace-entanglement-workflow.png)

*图 2｜同一阵列中两个点位的简化读出示意，不按比例。柱状图给出理想 Bell 态在 $XX$ 设置下的理论概率，不是实验数据。*

## 1. 联合空间怎样变成矩阵分块？

要比较局部和整体，先给联合矩阵安排一套能看出两边各自索引的积基。设 $A,B$ 的维数为 $d_A,d_B$，用正交积基 $|i\mu\rangle=|i\rangle_A\otimes|\mu\rangle_B$，令 $i$ 为外层索引、$\mu$ 为内层索引（从零开始，线性索引为 $i d_B+\mu$）。双比特的顺序是 $00,01,10,11$。归一化纯态、混合态及其矩阵元可统一写成

$$
\begin{aligned}
|\psi\rangle &= \sum_{i,\mu} C_{i\mu}|i\mu\rangle, & \sum_{i,\mu}|C_{i\mu}|^2 &= 1,\\
\rho_{AB} &= \sum_k p_k |\psi_k\rangle\langle\psi_k|, & p_k\ge 0,\quad \sum_k p_k &= 1,\\
(\rho_{AB})_{i\mu,j\nu} &= \sum_k p_k C^{(k)}_{i\mu} C^{(k)*}_{j\nu}. &&
\end{aligned}
$$

在这套积基里，联合状态与两边分开作用的算符可以用同样的行列索引表示；克罗内克积告诉我们后者的块长什么样。纯态是其中只有一项的情形。密度矩阵是厄米、半正定且迹为 1 的算符；混合分解不必唯一。对于分别作用在 $A,B$ 的矩阵 $M,N$，张量积在积基下就是克罗内克积：

$$
(M\otimes N)_{i\mu,j\nu}=M_{ij}N_{\mu\nu},\qquad
\rho_{AB}=\sum_{i,j}|i\rangle\langle j|\otimes R_{ij},\quad
(R_{ij})_{\mu\nu}=(\rho_{AB})_{i\mu,j\nu}.
$$

一边的矩阵元乘上另一边的整块矩阵，就有了克罗内克积： $M\otimes N$ 的每个块都是 $M_{ij}N$。但一般联合密度矩阵的块 $R_{ij}$ 各不相同，未必是同一个矩阵的倍数，不能把任意联合态写成一个克罗内克积。

## 2. 偏迹：为何必须对每个块取迹？

联合矩阵包含两边的信息；如果只测 A，就要从它提取出能复现 A 所有读数的矩阵。若只在 $A$ 做测量，结果 $a$ 的 POVM 元素为 $E_a$（$E_a\succeq0$、$\sum_a E_a=I_A$），联合空间的对应算符就是 $E_a\otimes I_B$。把任意 $A$ 算符 $O_A$ 代入积基展开，得到

$$
\begin{aligned}
\operatorname{Tr}[(O_A\otimes I_B)\rho_{AB}]
 &= \sum_{i,j,\mu}(O_A)_{ji}(\rho_{AB})_{i\mu,j\mu} \\
 &= \operatorname{Tr}(O_A\rho_A).
\end{aligned}
$$

把同一测量概率分别写在联合空间和局部空间后，就能逐块认出局部矩阵元来自哪里。要让等式对所有 $O_A$ 成立，$\rho_A$ 的矩阵元就被逐一确定。沿 $B$ 的同一个指标求和，而不是沿整张联合矩阵的主对角线求和：

$$
\begin{aligned}
(\rho_A)_{ij}&=(\operatorname{Tr}_B\rho_{AB})_{ij}
 =\sum_{\mu}(\rho_{AB})_{i\mu,j\mu}=\operatorname{Tr}R_{ij},\\
(\rho_B)_{\mu\nu}&=(\operatorname{Tr}_A\rho_{AB})_{\mu\nu}
 =\sum_i(\rho_{AB})_{i\mu,i\nu}.
\end{aligned}
$$

换言之，保留 $A$ 就把**每个** $B$ 块压成一个标量；保留 $B$ 就把 $A$ 的对角块相加。算符写法为 $\operatorname{Tr}_B\rho_{AB}=\sum_\mu(I_A\otimes\langle\mu|)\rho_{AB}(I_A\otimes|\mu\rangle)$。完备正交基的求和给出 $I_B$，所以换一组 $B$ 基底不改变结果；这也保证 $p(a)=\operatorname{Tr}(E_a\rho_A)$ 与 $B$ 的坐标选择无关。对于积态，$\operatorname{Tr}_B(\rho_A\otimes\rho_B)=\rho_A\operatorname{Tr}\rho_B=\rho_A$。偏迹对应忽略 $B$ 的结果，不是按 $B$ 的某个结果后选择：例如在 Bell 态上测 $Z_B$，条件于 $B=0$ 时 $A$ 为 $|0\rangle$，不区分结果时 $A$ 才是 $I_2/2$。

## 3. 从缩减矩阵到谱和熵

得到两个缩减态后，可以问它们的本征值怎样关联；对整体纯态，系数矩阵给出直接答案。整体为纯态时，把系数排成 $d_A\times d_B$ 矩阵 $C$。代入偏迹公式得 $\rho_A=CC^\dagger$、$\rho_B=C^{\mathsf T}C^*$（星号表示逐元共轭）。令 $C=U\Sigma V^\dagger$ 作奇异值分解，奇异值 $s_r$ 给出 $\lambda_r=s_r^2$。在相应的正交基下，$|\psi\rangle=\sum_r s_r|u_r\rangle\otimes|v_r^*\rangle$，其中 $u_r,v_r$ 是 $U,V$ 的列。两边的非零谱完全相同，且 $\sum_r\lambda_r=1$；只有一个非零 $\lambda_r$ 恰对应积纯态。

知道了谱，再用一个量描述这些本征值离“全落在一个态上”有多远。对任意密度矩阵 $\rho$，按本征值定义以 bit 为单位的熵，采用极限约定 $0\log_2 0=0$：

$$
S(\rho)=-\operatorname{Tr}(\rho\log_2\rho)=-\sum_r\lambda_r\log_2\lambda_r,\qquad
E(|\psi\rangle)=S(\rho_A)=S(\rho_B)\quad (\rho_{AB}\text{ 为纯态}).
$$

按这个定义，熵 $S$ 只由谱决定，因此不会把换一个测量基造成的随机性算成态本身的混合。例如 $|+\rangle$ 在 $Z$ 基给出均匀分布，却是熵为零的纯态。整体纯态的 $S(\rho_{AB})=0$，而局部熵可非零：完整态的相干性编码在联合自由度里，单边无法访问。对双分纯态，$0\le E\le\log_2\min(d_A,d_B)$；等权占满较小 Schmidt 空间时取上限。在独立同分布的多副本、允许局域操作和经典通信的渐近极限下，$E$ 也是每份纯态可浓缩的 Bell 对数（ebit/份）[1]。

## 4. Bell 态与经典混合：局部相同，联合不同

为了把“局部混合”和“全局纠缠”分开看，选一对单边读数相同、联合相干性不同的例子。取 $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt{2}$；经典对照由一枚公平硬币决定制备 $00$ 或 $11$，两种制备之间没有相干性。按前述积基排列：

$$
\rho_{\Phi^+}=\tfrac12\begin{pmatrix}1&0&0&1\\0&0&0&0\\0&0&0&0\\1&0&0&1\end{pmatrix},\qquad
\rho_{\rm cl}=\tfrac12\begin{pmatrix}1&0&0&0\\0&0&0&0\\0&0&0&0\\0&0&0&1\end{pmatrix}.
$$

先对这两个矩阵各做一次偏迹，就能看见局部信息怎样把相干性隐藏起来。两者都有 $\rho_A=\rho_B=I_2/2$，局部熵都是 1 bit；任何单边测量都无法区分它们。Bell 态的全局谱为 $(1,0,0,0)$，故全局熵为 0、纠缠为 1 ebit；经典混合的全局谱为 $(1/2,1/2,0,0)$，全局熵为 1 bit，却是两个积态的概率混合，完全可分。甚至无关联的 $(I_2/2)\otimes(I_2/2)$ 也有同样的边缘态。**混合整体的边缘熵既不单独量化纠缠，也不单独量化总关联。**

局部读不出差别；即使两站都测计算基，差别仍藏在相位里。要把它显出来，就得换联合测量基。两态都有 $\langle Z\otimes Z\rangle=1$。改用 $X$ 基，两边各自测量并按**同一轮**配对结果，Bell 态只给 $++$、$--$，各占一半；经典混合四个联合结果各占四分之一。因此 $\langle X\otimes X\rangle$ 分别为 1、0。这来自 $X\otimes X$ 交换 $|00\rangle$ 和 $|11\rangle$，所以能访问图 1 中的相干项。单个这样的相关量可以区分这两个已指定的候选态，但本身不是对任意未知态的纠缠证明。

## 5. 中性原子双比特：从分析脉冲到可报告量

只分辨上面两个例子，一组联合测量就足够；若想重建两比特的密度矩阵，就要把联合测量扩展到一整组基。

1. **先准备能分别测三个轴的读出。** 这样才能收集重建时需要的联合观测量。 在两个点位反复制备同一目标态；对每个点位分别选择 $X,Y,Z$，共九个设置。若 $R_\alpha(\theta)=e^{-i\theta\sigma_\alpha/2}$，且装置以 $Z$ 读出，则测 $X$ 前施加 $R_y(-\pi/2)$，测 $Y$ 前施加 $R_x(+\pi/2)$，测 $Z$ 不旋转。这些选择满足 $U^\dagger ZU=P$，其中 $P$ 是目标 Pauli 算符。实际旋转相位和读出需校准。
2. **每轮把两点的结果记在一起。** 关联取的是同一轮的结果乘积。 对设置 $(P,Q)$，把读出的 $0,1$ 映射成 $s,t=+1,-1$，记录联合计数 $n^{PQ}_{st}$。若可标记损失、未判定或泄漏，单列这类事件，不直接映成逻辑 $1$。若只分析双点位通过筛选的样本，报告每个设置的保留率、筛选规则以及量是条件量；如果保留与状态或设置相关，需建模或校准，不能默认所有设置仍采到同一系综。
3. **把联合计数变成矩阵。** 有了每种设置的四种结果，就能先求关联，再用它们反演密度矩阵。 理想读出下，频率 $f^{PQ}_{st}$ 是同一设置内的计数归一化，给出 $T_{PQ}=\sum_{s,t}st f^{PQ}_{st}$ 的估计；边缘频率给出 $T_{PI}$ 和 $T_{IQ}$ 的估计，同一边缘的重复测量可做一致性检查。用 Pauli 基的迹正交性可线性反演：

   $$
   T_{PQ}=\operatorname{Tr}[\rho_{AB}(P\otimes Q)],\quad
   \rho_{AB}=\tfrac14\sum_{P,Q\in\{I,X,Y,Z\}}T_{PQ}\,P\otimes Q,\qquad T_{II}=1.
   $$

   有限计数下，直接反演还须通过物理性检查：估计噪声可能使线性反演出现负本征值。计算熵前应得到物理态，例如用计数似然在 $\rho\succeq0,\operatorname{Tr}\rho=1$ 下拟合，并在观测模型中纳入已标定的读出误差；用重采样（重复拟合）等方法传播统计不确定度，并另述标定误差 [2]。
4. **从物理态提取与问题对应的量。** 如果要描述局部混合，读缩减态的谱；如果要见证纠缠，另选有可分界的联合量。 从物理态取偏迹，再对角化，报告谱与熵及其不确定度。若整体纯态不是已知前提，不把 $S(\rho_A)$ 当纠缠量。对目标 $\Phi^+$，可另报保真度 $F_{\Phi^+}=\langle\Phi^+|\rho_{AB}|\Phi^+\rangle=(1+T_{XX}-T_{YY}+T_{ZZ})/4$。任一积纯态与 $\Phi^+$ 的平方重叠至多为 $1/2$（由 Cauchy–Schwarz 不等式），故任一可分混合态也满足此上界；可信下界大于 $1/2$ 即可见证纠缠，无需假定纯态。三个设置足以估计这个见证量，但不够进行完整层析。

验证目标态的纠缠和重建整个密度矩阵需要不同的数据；两项中性原子实验分别给出了这两种做法：Evered 等用联合布居和宇称振荡约束 Bell 态相干性与保真度，不等于测量完整密度矩阵 [3]；Chung 等对四个物理比特使用 $3^4=81$ 个层析设置表征编码 Bell 态，并按不同稳定子后选择报告结果 [4]。图 2 是双物理比特的教学方案，不是任一论文的装置或数据复绘。

### 原始文献

若要复核从读数到密度矩阵这一步，可先看层析反演与物理态约束，再对照实验为不同目标用了多少联合设置。

1. C. H. Bennett 等，*Concentrating partial entanglement by local operations*，Phys. Rev. A **53**, 2046 (1996)。[DOI](https://doi.org/10.1103/PhysRevA.53.2046)
2. D. F. V. James 等，*Measurement of qubits*，Phys. Rev. A **64**, 052312 (2001)。[DOI](https://doi.org/10.1103/PhysRevA.64.052312)
3. S. J. Evered 等，*High-fidelity parallel entangling gates on a neutral-atom quantum computer*，Nature **622**, 268–272 (2023)。[DOI](https://doi.org/10.1038/s41586-023-06481-y)
4. W. C. Chung 等，*Fault-tolerant operation and materials science with neutral atom logical qubits*，npj Quantum Inf. **11**, 193 (2025)。[DOI](https://doi.org/10.1038/s41534-025-01095-w)
