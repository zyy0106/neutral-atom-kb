四个量子比特先各自制备为 $|+\rangle$，再沿线图的三条边施加 CZ。CZ 把两端各自的 $X$ 变成带邻点 $Z$ 的稳定子；两端稳定子的乘积就是 $X_1 Z_2 Z_3 X_4$。因此，在同一轮中按 $X,Z,Z,X$ 读出四个位点，理想簇态应给出**偶数个负本征值**，尽管单个位点的结果并不固定。

![四个位点从独立加态经三条 CZ 边变为线性簇态；两端稳定子的支撑合并为 XZZX](figures/xzzx-cluster-stabilizer-principle.png)

*图 1｜CZ 边定义逻辑连通关系，不指定原子的实际摆放或输运轨迹。*

![四路门与读出时序：先制备再施加 CZ，在端点换基，判定同轮四个位是否完整并统计宇称](figures/xzzx-cluster-stabilizer-workflow.png)

*图 2｜先并行施加两端的 CZ，再施加中间一条边的 CZ。表中的比特串仅用于演示宇称与缺失处理。*

## 1. CZ 怎样把单点 X 变成稳定子

位置编号固定为 $1,2,3,4$；下标是算符所作用的位点，省略的张量因子为恒等算符 $I$。$X$ 翻转计算基的 $|0\rangle$ 和 $|1\rangle$，$Z$ 在这两个态上的本征值依次为 $+1,-1$。每个输入态 $|+\rangle=(|0\rangle+|1\rangle)/\sqrt{2}$ 都满足 $X|+\rangle=|+\rangle$。在邻边 $(1,2),(2,3),(3,4)$ 上施门，定义

$$
\begin{aligned}
U&=\mathrm{CZ}_{12}\mathrm{CZ}_{23}\mathrm{CZ}_{34},\\
|C_4\rangle&=U|+\rangle^{\otimes 4}.
\end{aligned}
$$

三个 CZ 在计算基中都为对角算符，彼此对易。对一条边，$\mathrm{CZ}_{ij}|a,b\rangle=(-1)^{ab}|a,b\rangle$，其中 $a,b\in\{0,1\}$ 分别是 $i,j$ 的计算基标签。共轭 $X_i$ 时，两次 CZ 分别在翻转前后产生相位；翻转后的第一个标签是 $1-a$，所以总相位为 $(-1)^{ab+(1-a)b}=(-1)^b$。这正是在邻点 $j$ 上乘了一个 $Z$：

$$
\begin{aligned}
\mathrm{CZ}_{ij}X_i\mathrm{CZ}_{ij}^{\dagger}&=X_iZ_j,\\
\mathrm{CZ}_{ij}Z_i\mathrm{CZ}_{ij}^{\dagger}&=Z_i.
\end{aligned}
$$

于是 $K_i=UX_iU^\dagger$ 等于位点 $i$ 上的 $X_i$ 乘以所有邻点的 $Z$。由 $K_i|C_4\rangle=UX_i|+\rangle^{\otimes 4}=|C_4\rangle$，这些算符都是簇态的稳定子，即作用一次不改变该态。这个图态构造见 [Hein、Eisert 和 Briegel（2004）](https://doi.org/10.1103/PhysRevA.69.062311)。四个生成元为

$$
\begin{aligned}
K_1&=X_1Z_2, & K_2&=Z_1X_2Z_3,\\
K_3&=Z_2X_3Z_4, & K_4&=Z_3X_4.
\end{aligned}
$$

$K_1$ 和 $K_4$ 分别只作用于位点 $(1,2)$ 和 $(3,4)$，相乘时不涉及同一位点上不同泡利算符的换序，因此没有额外负号：

$$
\begin{aligned}
O&=K_1K_4=(X_1Z_2)(Z_3X_4)\\
 &=X_1Z_2Z_3X_4,\\
O|C_4\rangle&=|C_4\rangle.
\end{aligned}
$$

## 2. 怎样从一次 Z 读出得到 XZZX

制备完成后，在端点 $1,4$ 施加 Hadamard 门 $H$，然后对四个位点都做计算基读出。由于 $H^\dagger ZH=X$，端点此时测得的 $Z$ 等效于换基前的 $X$；中间两点不旋转，直接测 $Z$。若改用脉冲表示，定义 $R_y(\theta)=\exp(-i\theta Y/2)$，其中 $Y$ 为泡利 $Y$ 算符；则 $R_y(-\pi/2)^\dagger ZR_y(-\pi/2)=X$。用反向脉冲会读到 $-X$，若仅一个端点反向就会翻转整个宇称符号；即使两端的负号相消，也应校准并记录每个位点的符号。实际成像须先把可判定信号标成逻辑 $0/1$，不能默认亮、暗和缺失就是同一套标签。

设第 $r$ 次完整测量的读出位为 $b_{ri}\in\{0,1\}$，取 $0\mapsto+1$、$1\mapsto-1$。该轮样本是四个局域本征值的乘积：

$$
 m_r=\prod_{i=1}^{4}(-1)^{b_{ri}}=(-1)^{b_{r1}+b_{r2}+b_{r3}+b_{r4}}.
$$

偶数个 $1$ 得 $m_r=+1$，奇数个 $1$ 得 $m_r=-1$。把**同一轮**的结果相乘再跨轮平均，不是把四个位点各自的均值相乘。令 $N_+,N_-$ 为完整轮中两种宇称的计数，则

$$
\begin{aligned}
\widehat{\langle O\rangle}_{\mathrm{valid}}
&=\frac{1}{N_{\mathrm{valid}}}\sum_{r\in\mathrm{valid}}m_r
=\frac{N_+-N_-}{N_{\mathrm{valid}}},\\
N_{\mathrm{valid}}&=N_++N_->0.
\end{aligned}
$$

先定义纳入统计的总轮数 $N_{\mathrm{attempt}}$，例如只计初始确认四点均装载的尝试；再以四点均能判定逻辑态为完整轮。丢失或无法判态的位点标记为缺失，不填成 $0$ 或 $1$；同时报告 $N_{\mathrm{valid}}/N_{\mathrm{attempt}}$。若没有完整轮，均值未定义；若保留概率依赖于状态或结果，完整轮均值一般不是全体尝试的无偏估计。

## 3. 这个数检验了什么

理想簇态的 $\langle O\rangle=+1$，因为测量结果只落在 $O$ 的正本征子空间。但完全可分的态 $|+\rangle_1|0\rangle_2|0\rangle_3|+\rangle_4$ 也给出 $+1$。因此这个数字衡量的是一条四点关联；要检验目标簇态，还须取得其他独立稳定子的信息，不能用该数字单独报告保真度或认证多体纠缠。

公开的中性原子实验可参看 [Bluvstein 等，*Nature* **604**, 451–456（2022），图 2](https://doi.org/10.1038/s41586-022-04592-6)：该工作用光镊阵列制备十二位点线性簇态，并通过在奇、偶子晶格分别换基，测量各位点的稳定子。它提供的是线性图态制备和局域换基读出的实验例证；本文四位点的 $K_1K_4$ 是独立推导的教学模型。

另一项近期实验是 [Lib 等，*Velocity-Enabled Quantum Computing with Neutral Atoms*（2026 年预印本），图 4](https://arxiv.org/abs/2603.15561v1)：作者用两层并行纠缠门制备八位点线性簇态，并通过选择各原子的测量基来测量稳定子。
