CZ 门改变的是概率振幅的相对相位。直接按计算基拍照，可能得到相同的占据概率；加入基变换后，不同振幅可以在同一个输出端相加或相消，相位于是变成可见的概率差。

![两量子比特进入 CZ，并在四个计算基分量上获得相位](figures/cz-principle.png)

*图 1｜CZ 是一个双量子比特有效作用；只有双 1 分量获得相对负号。*

![制备双加态，通过 CZ 后对第二量子比特作 Hadamard，再读出 Bell 态关联](figures/cz-workflow.png)

*图 2｜示例门序列。Z 基确认偶宇称；X 基补充相干性信息。*

## 相位怎么改变两个量子比特

要找出 CZ 改变了哪一个相对相位，先按两个比特的取值给振幅排好顺序。量子比特的计算基记为 $\lvert0\rangle$、$\lvert1\rangle$。两个量子比特的计算基按 $\lvert00\rangle,\lvert01\rangle,\lvert10\rangle,\lvert11\rangle$ 排列。在这套基中，理想的受控 $Z$ 门是

$$
U_{\mathrm{CZ}}=\operatorname{diag}(1,1,1,-1).
$$

矩阵里唯一的负号 $-1=e^{i\pi}$ 只给最后一项加上 $\pi$ 的相位。把两个量子比特制备为 $\lvert+\rangle=(\lvert0\rangle+\lvert1\rangle)/\sqrt2$ 后，CZ 的输出为

$$
\frac{\lvert00\rangle+\lvert01\rangle+\lvert10\rangle-\lvert11\rangle}{2}.
$$

直接测这个输出，只会读到各项振幅的大小。四种计算基结果的概率都是 $1/4$；这是因为每项的振幅模平方相同。若要看到负号，得把不同项合并到共同测量输出。

## 基变换怎样让相位可见

为了让相位差变成不同的测量结果，先把第二个比特的两项合在一起。将上式按第一个量子比特重组，可写成 $(\lvert0+\rangle+\lvert1-\rangle)/\sqrt2$，其中 $\lvert-\rangle=(\lvert0\rangle-\lvert1\rangle)/\sqrt2$。作用在第二量子比特上的 Hadamard 门 $H$ 将 $\lvert+\rangle$ 映到 $\lvert0\rangle$，将 $\lvert-\rangle$ 映到 $\lvert1\rangle$，于是得到 Bell 态

$$
\lvert\Phi^+\rangle=\frac{\lvert00\rangle+\lvert11\rangle}{\sqrt2}.
$$

变基后只能读到偶宇称结果 $00,11$，这就看到了相位对关联的影响。若还要区分相干 Bell 态与 00、11 各占一半的经典混合，可再用 $X$ 基读出两比特。理想 Bell 态在 $X$ 基也只给出同号结果；对上述经典混合，$X$ 基同号和异号各占一半。两种基分别提供布居和相干性信息。

## 目标态保真度与门性能

既然两组测量分别给布居和相干信息，就可以把它们合成一个数，衡量输出离目标态有多近。若输出由密度算符 $\rho$ 描述，纯目标态的保真度是在该目标态上的投影概率：

$$
F_{\Phi^+}=\langle\Phi^+\rvert\rho\lvert\Phi^+\rangle
=\tfrac12(P_{00}+P_{11})+\operatorname{Re}(\rho_{00,11}).
$$

保真度式的两项正好对应前面讨论的两种信息。$P_{ij}$ 是计算基布居，$\rho_{00,11}$ 是两个偶宇称分量的相干项。完整估计这一相干项可采用适当的基变换与宇称测量；仅有一个输入态的目标态保真度，是对该态制备序列的评估。若要评价门对任意输入的表现，应采用相应的门表征协议。原子未检出还会改变观测样本，详见[态选择性读出](state-readout.html)与[数据分析的统计分母](analysis.html)。

## 延伸阅读

要把这里的 Bell 态示例放回实验背景，可以对照阵列中并行纠缠门的表征，以及这些门怎样用于逻辑处理。

- Simon J. Evered 等，*High-fidelity parallel entangling gates on a neutral-atom quantum computer*, Nature (2023) · [DOI](https://doi.org/10.1038/s41586-023-06481-y)。中性原子阵列上并行纠缠门及其表征。
- Dolev Bluvstein 等，*Logical quantum processor based on reconfigurable atom arrays*, Nature（在线发表 2023，卷期 2024） · [DOI](https://doi.org/10.1038/s41586-023-06927-3)。可重构原子阵列与逻辑量子处理。
