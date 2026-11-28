电子调频可以移动光学势阱。关键是区分声光调制器的射频设定、两束光在原子处的频差，以及相机里的像素漂移：前两者决定怎样驱动，最后一项用来标定原子是否随势阱移动。

![AOM 内的声光作用、对向晶格光、移动势阱与底部成像](figures/lattice-principle.png)

*图 1｜对向双束等效模型。橙点为原子，虚线跟踪同一个势阱；青色锥形表示成像光路。*

![不同频率与等待时间组合如何产生峰值位置斜率与零漂移区间](figures/lattice-workflow.png)

*图 2｜测量路线。频率用符号表示，亮斑与斜率线用于示意。*

## 射频怎样变成光的频差

声光调制器（AOM）的换能器把射频电信号转成晶体中的声波。声波形成移动的折射率条纹，入射光被这组条纹衍射，一次衍射后，输出光频为

$$
\nu_{\mathrm{out}}=\nu_{\mathrm{in}}+q f_{\mathrm{AOM}}.
$$

$q$ 是带符号的衍射级次，$f_{\mathrm{AOM}}$ 是射频驱动频率。沿 $+x$ 和 $-x$ 行进的两束光到达原子区时，其频率分别为 $\nu_1$ 和 $\nu_2$；决定条纹运动的是这两路的**总频移之差** $\Delta\nu=\nu_1-\nu_2$。例如，两路分别经历同样的正频移时，频差为零。单程或多程、衍射级次及参考光路的频移决定改变射频后 $\Delta\nu$ 的变化量。

## 光频差怎样移动势阱

对近似反向、波长近似相同且偏振匹配的两束光，取共同波长 $\lambda$，波数 $k=2\pi/\lambda$。两束光在空间的相位梯度分别是 $+k$ 和 $-k$；相减后得到干涉相位

$$
\theta(x,t)=2kx-2\pi\Delta\nu\,t+\phi,
$$

其中 $\phi$ 是初始相对相位。两束电场相加并对光学周期做平均，交叉项留下与 $\cos\theta$ 成正比的周期性光强。相邻亮纹相位相差 $2\pi$，故晶格周期为 $d=\lambda/2$。一般的交叉角度用波矢差确定晶格法向和周期：$d=2\pi/\lvert\mathbf{k}_1-\mathbf{k}_2\rvert$。

原子的动态极化率描述光场诱导的偶极响应。在偶极势近似下，$U(x,t)\propto-\operatorname{Re}(\alpha)I(x,t)$，其中 $I$ 是光强，$\alpha$ 是极化率；实部的符号决定阱底在亮纹还是暗纹。两种情况下，势阱都与干涉图样一起平移。跟踪一个亮纹就是跟踪固定的 $\theta$，故在相对相位偏置稳定时

$$
2k\,\frac{dx}{dt}=2\pi\Delta\nu,
\qquad v_{\mathrm{lat}}=\frac{\lambda}{2}\Delta\nu.
$$

相对频差每累积一个周期，图样就平移一个晶格间距。如果光路引入随时间变化的附加相位 $\phi(t)$，速度由 $[2\pi\Delta\nu-\dot\phi(t)]/(2k)$ 给出。对稳定光路，扫动频差可改变瞬时速度，扫频速率决定晶格加速度。

## 原子为什么会跟上

在一个势阱底部附近，原子近似受到谐振回复力。以 $x_0(t)$ 表示阱底，$m$ 表示质量，$\omega_{\mathrm{trap}}$ 表示阱内小振动角频率，则

$$
F(x,t)\approx-m\omega_{\mathrm{trap}}^2[x-x_0(t)].
$$

阱向右移动时，落在阱底左侧的原子受到向右的力，并可在跟随阱底的同时产生振动。阱深决定原子保持束缚的能量范围；启动和制动的加速度决定随阱参考系中的惯性力，因此输运轨迹要兼顾速度和振动激发。

## 用图像标定零漂移

固定一个射频设定，改变拍照前的等待时间。对每张图选出感兴趣区域（ROI），记录其中最大信号的横向像素坐标。这个位置随时间的斜率就是像素漂移速率；它的正负表示图像坐标增大或减小。扫频时找到斜率相反的相邻设定；当斜率随频率连续变化时，零漂移工作点在两者之间。成像参考稳定且原子跟随晶格时，这个工作点可用于标定晶格静止。

具体的峰值提取、单位换算和拟合见[实验数据分析](analysis.html)。

## 延伸阅读

- Lei Xu 等，*Transporting Cold Atoms towards a GaN-on-Sapphire Chip via an Optical Conveyor Belt*, Chinese Physics Letters 40, 093701 (2023) · [DOI](https://doi.org/10.1088/0256-307X/40/9/093701)。光学传送带输运冷原子的直接实验案例。
- Sascha H. Hauck、Vladimir M. Stojanović，*Coherent Atom Transport via Enhanced Shortcuts to Adiabaticity: Double-Well Optical Lattice*, Physical Review Applied 18, 014016 (2022) · [DOI](https://doi.org/10.1103/PhysRevApplied.18.014016)。双阱光晶格中输运轨迹与运动激发的理论研究。
