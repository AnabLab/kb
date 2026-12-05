---
title: Z_2^2 * Z_2 has the kernel n-unipotent property over F_4 for n at most 24
kind: theorem
summary: 'For $q=4$, $\mathcal Z_4(19)\cap\mathbb F_2[d]=0$, and for $k=5,6,7$ the anchored six-point determinants times forms of degree $18-k$ span $\mathcal Z_k(23-k)\cap\mathbb F_2[d]$, on which the shuffle is injective. So $\mathbb Z_2^2*\mathbb Z_2$ has the property over $\mathbb F_4$ for $n\le24$.'
tags: [pro-p-groups, galois-groups, galois-cohomology]
edges:
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-23, label: uses, note: "its proposition with $m=23$, Lemma 25, part 1 of its theorem ($\\mathcal Z_4(18)=0$) and part 3 for $m\\le22$"}
  - {to: anchored-six-point-determinants-span-the-degree-15-configuration-identities-over-f4, label: uses, note: "$g_\\Phi$, the forms $\\Phi_T$, supports, $\\mathcal Y_s(D)$, Lemma 26 and its proof (admissibility), parts (a) to (c) of its calculation, and part 3 of its theorem for $k=8$"}
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-22, label: uses, note: "Lemma 24, the peeling procedure of step 2 of part (b) of its calculation, and part 1 of its theorem ($\\mathcal Z_4(17)=0$)"}
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-21, label: uses, note: "part 1 of its theorem ($\\mathcal Z_4(16)=0$)"}
  - {to: six-point-determinant-vanishes-on-every-fq-line-configuration, label: uses, note: "$\\mathrm{row}$ and $F$"}
  - {to: unipotent-detection-in-free-pro-p-products, label: uses, note: "Lemma 1"}
  - {to: unipotent-detection-is-the-same-for-all-rank-two-demushkin-factors-with-q-not-2, label: uses, note: "Corollary 1, for corollary (b)"}
  - {to: kernel-unipotent-failures-of-right-angled-artin-pro-p-groups-persist-in-larger-sizes, label: uses, note: "corollary (b), for the threshold $n_1(4)$"}
---

**Setting.** Fix a prime $p$ and a power $q=p^f$, and let
$$G=\langle x,y,z\mid[x,y]=1\rangle_{\text{pro-}p}=\mathbb Z_p^2*\mathbb Z_p.$$
We use the notation of [the theorem over $\mathbb F_4$ up to size $23$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-23.md) and of [the theorem on degree-$15$ identities](anchored-six-point-determinants-span-the-degree-15-configuration-identities-over-f4.md), and the entries cited there: detecting degree $m$ over $\mathbb F_q$, the pairs $a_l=(X_l,Y_l)$ and $d_l=(d_l',d_l'')$, configurations, the spaces $\mathcal Z_k(D)$, $f_\Phi$, $\mathrm{red}_q$ and reduced monomials, the one-letter shuffle $\mathrm{Sh}$, Lemma 24 (peeling), Lemma 25 (the shuffle in point coordinates), $g_\Phi=f_\Phi|_{a_k=0}$, the forms $\Phi_T$, supports, the spaces $\mathcal Y_s(D)$ and their dimensions $y_s(D)$, admissible forms (from the proof of Lemma 26), Lemma 26 (support decomposition), full candidates and the matrix $A_{\mathrm{full}}$, and, from [the six-point determinant entry](six-point-determinant-vanishes-on-every-fq-line-configuration.md), $\mathrm{row}(a)=(1,X,Y,X^q,Y^q,\Lambda(a))$ and the determinant $F$ of six rows.

*Products.* Let $k\ge5$, let $T=\{t_1<\cdots<t_5\}\subseteq\{0,\ldots,k-1\}$, and let $\mu$ be a monomial of degree $j\ge0$ in the $2k$ coordinates $X_0,Y_0,\ldots,X_{k-1},Y_{k-1}$. Let $\Phi_{T,\mu}$ be the form in $d_1,\ldots,d_k$ with
$$g_{\Phi_{T,\mu}}=F(a_{t_1},\ldots,a_{t_5},0)\cdot\mu .$$
It exists and has coefficients in $\mathbb F_p$, as $\Phi\mapsto g_\Phi$ is a bijection onto the forms of the same degree in $a_0,\ldots,a_{k-1}$ that preserves coefficients in $\mathbb F_p$ (Setting of the theorem on degree-$15$ identities). Explicitly, $\Phi_{T,\mu}(d_1,\ldots,d_k)=\Phi_T(d_1,\ldots,d_k)\,\mu(A_0,\ldots,A_{k-1})$ with $A_l=d_{l+1}+\cdots+d_k$, since $\Phi(d_1,\ldots,d_k)=g_\Phi(A_0,\ldots,A_{k-1})$ for every $\Phi$. As $(d_1,\ldots,d_k)\mapsto(A_0,\ldots,A_{k-1})$ is linear and invertible, the $\Phi_{T,\mu}$ with $T$ fixed and $\mu$ of degree $j$ span $\Phi_T\cdot\mathbb F_p[d_1,\ldots,d_k]_j$, where $\mathbb F_p[d_1,\ldots,d_k]_j$ denotes the forms of degree $j$. The lemma proved here is numbered 27.

**Lemma 27 (products).** Let $k\ge5$ and $j\ge0$. Every $\Phi_{T,\mu}$ with $\mu$ of degree $j$ lies in $\mathcal Z_k(3q+3+j)\cap\mathbb F_p[d_1,\ldots,d_k]$.

*Proof.* By the proof of Lemma 26, a form $\Phi$ of degree $D$ lies in $\mathcal Z_k(D)$ exactly when $g_\Phi$ is admissible, that is, $g_\Phi(s_0v_0-s_kv_k,\ldots,s_{k-1}v_{k-1}-s_kv_k)=0$ in $\mathbb F_q[s_0,\ldots,s_k]$ for every $v\in(\mathbb F_q^2)^{k+1}$. By the Setting of the theorem on degree-$15$ identities, $\Phi_T\in\mathcal Z_k(3q+3)$, so $g_{\Phi_T}=F(a_{t_1},\ldots,a_{t_5},0)$ is admissible. For $g_{\Phi_{T,\mu}}=g_{\Phi_T}\cdot\mu$ the left side of the condition is the left side for $g_{\Phi_T}$ times $\mu(s_0v_0-s_kv_k,\ldots,s_{k-1}v_{k-1}-s_kv_k)$, so it is $0$. The determinant $F(a_{t_1},\ldots,a_{t_5},0)$ is homogeneous of degree $1+1+q+q+(q+1)=3q+3$, the sum of the degrees of the last five entries of $\mathrm{row}$, so $g_{\Phi_{T,\mu}}$ and $\Phi_{T,\mu}$ are zero or homogeneous of degree $3q+3+j$. $\square$

**Theorem.** This is proved here; the proof of parts 1 to 3 includes finite computer calculations, specified below. Let $p=2$ and $q=4$.

1. $y_s(19)=0$ for $1\le s\le4$. Hence $\mathcal Z_4(19)\cap\mathbb F_2[d_1,\ldots,d_4]=0$.
2. $y_5(16)=10$, $y_6(16)=10$, $y_7(16)=0$, $y_5(17)=55$, $y_6(17)=114$ and $y_5(18)=220$.
3. Let $(k,j)$ be $(5,3)$, $(6,2)$ or $(7,1)$, so that $15+j=23-k$. Then
$$\mathcal Z_k(23-k)\cap\mathbb F_2[d_1,\ldots,d_k]=\sum_T\Phi_T\cdot\mathbb F_2[d_1,\ldots,d_k]_j,$$
the sum over the five-element subsets $T$ of $\{0,\ldots,k-1\}$, and this space has dimension $220$, $444$ and $280$ for $k=5,6,7$. The only $\Phi$ in it with $\mathrm{Sh}(\Phi)=0$ is $\Phi=0$.
4. $G=\mathbb Z_2^2*\mathbb Z_2$ detects every degree $m\le23$ over $\mathbb F_4$.
5. $G$ has the kernel $n$-unipotent property over $\mathbb F_4$, and over every finite field containing $\mathbb F_4$, for every $n\le24$.

For $k=5$ the only $T$ is $\{0,\ldots,4\}$, $\Phi_T=\Phi_F$, and part 3 says that the $220$ products of $\Phi_F$ with the monomials of degree $3$ in $d_1,\ldots,d_5$ are a basis of $\mathcal Z_5(18)\cap\mathbb F_2[d_1,\ldots,d_5]$.

**Corollary.** This is proved here.

- (a) Let $n_1(q)$ be as in corollary (b) of [the persistence theorem](kernel-unipotent-failures-of-right-angled-artin-pro-p-groups-persist-in-larger-sizes.md), so that $G$ has the property over $\mathbb F_q$ exactly for $n<n_1(q)$. Then $n_1(4)\ge25$.
- (b) Let $Q\ge4$ be a power of $2$ and $G_Q=\langle x,y,z\mid x^Q[x,y]=1\rangle_{\text{pro-}2}=D_Q*\mathbb Z_2$. Then $G_Q$ detects every degree $m\le23$ over $\mathbb F_4$, and has the kernel $n$-unipotent property over $\mathbb F_4$, and over every finite field containing $\mathbb F_4$, for every $n\le24$.

**The calculation.** Let $p=2$ and $q=4$.

*(a) The matrices.* By part (a) of *The calculation* of the theorem on degree-$15$ identities, for $s\ge1$ and $D\ge1$, $\mathcal Y_s(D)$ is the kernel of $A_{\mathrm{full}}$ on the span of the full candidates $M-\mathrm{red}_q(M)$, $M$ a non-reduced monomial of degree $D$ in $a_0,\ldots,a_{s-1}$ with support $\{0,\ldots,s-1\}$. Here $A_{\mathrm{full}}(g)=\mathrm{red}_q(g(a_0+w,\ldots,a_{s-1}+w))$, and its rows are all reduced monomials in $a_0,\ldots,a_{s-1},w$. So $y_s(D)$ is the number of full candidates minus the rank of $A_{\mathrm{full}}$.

*(b) Ranks.* For each $(s,D)$ in the table below, two programs in C did the following over $\mathbb F_2$.

1. *First peeling.* The first program computed the entries of $A_{\mathrm{full}}$ in the rows of $w$-degree $1$ to $5$, on all full candidates at once, and peeled as in part (b) of *The calculation* of the theorem on degree-$15$ identities: as long as one of these rows had exactly one nonzero entry among the remaining columns, it removed that column. As shown in step 2 of part (b) of *The calculation* of [the theorem up to size $22$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-22.md), the removed columns, in the order of removal, and the recorded rows satisfy the hypothesis of Lemma 24 for $A_{\mathrm{full}}$ with all its rows.
2. *The remaining columns.* Let $C'$ be the set of the other columns. The second program computed the columns in $C'$ of $A_{\mathrm{full}}$ in all its rows, of $w$-degree $1$ to $D$, each column as the exact list of its nonzero entries; the part of $w$-degree $0$ is $\mathrm{red}_q(M-\mathrm{red}_q(M))=0$. It then peeled again in the same way, now with all these rows, and ran Gaussian elimination over $\mathbb F_2$ on the columns that were not removed. By Lemma 24, applied to the submatrix formed by the columns in $C'$, its rank is the number of columns removed in this step plus the rank found by elimination.

By Lemma 24, the rank of $A_{\mathrm{full}}$ is the number of columns removed in step 1 plus the rank on $C'$, so $y_s(D)=\lvert C'\rvert-(\text{rank on }C')$.

| $(s,D)$ | full candidates | rows of $w$-degree $1$ to $5$ | $\lvert C'\rvert$ | peeled in step 2 | rank on $C'$ | $y_s(D)$ |
|---|---:|---:|---:|---:|---:|---:|
| $(1,19)$ | $15$ | $53$ | $0$ | | $0$ | $0$ |
| $(2,19)$ | $1110$ | $5255$ | $0$ | | $0$ | $0$ |
| $(3,19)$ | $25629$ | $140959$ | $63$ | $63$ | $63$ | $0$ |
| $(4,19)$ | $288564$ | $1974790$ | $13796$ | $948$ | $13796$ | $0$ |
| $(5,16)$ | $315550$ | $3844175$ | $1500$ | $0$ | $1490$ | $10$ |
| $(6,16)$ | $838680$ | $14602814$ | $720$ | $0$ | $710$ | $10$ |
| $(7,16)$ | $1461012$ | $39143769$ | $0$ | | $0$ | $0$ |
| $(5,17)$ | $604535$ | $6674550$ | $9040$ | $0$ | $8985$ | $55$ |
| $(6,17)$ | $1906020$ | $29681506$ | $9000$ | $0$ | $8886$ | $114$ |
| $(5,18)$ | $1095960$ | $10921985$ | $37380$ | $0$ | $37160$ | $220$ |

For $(5,18)$ the second program was run separately on the columns in $C'$ of each class of the $X$-degree modulo $3$, which are $12580$, $12400$ and $12400$ columns with ranks $12510$, $12325$ and $12325$. This gives the rank on $C'$, as $A_{\mathrm{full}}$ is the direct sum of the three blocks, by the argument of part (a) of *The calculation* of the theorem up to size $23$: $\mathrm{red}_q$ changes the $X$-degree of a monomial by a multiple of $q-1=3$, and substituting $a_l+w$ for $a_l$ preserves it. Exponents were stored exactly, five bits each in step 1 and six bits each in step 2, in $128$-bit keys. Step 1 takes under a minute in each case on $32$ threads, and step 2 at most about $20$ minutes.

*(c) Shuffles.* For $(k,j)=(5,3)$, $(6,2)$ and $(7,1)$, and each five-element $T\subseteq\{0,\ldots,k-1\}$ and monomial $\mu$ of degree $j$ in $X_0,Y_0,\ldots,X_{k-1},Y_{k-1}$, a program in Python computed exactly, as a polynomial over $\mathbb F_2$ in the pairs $e,c_0,\ldots,c_{k-2}$, the right side of Lemma 25 for $g=g_{\Phi_{T,\mu}}$:
$$S_{T,\mu}=\sum_{i=1}^kF\bigl(b^{(i)}_{t_1},\ldots,b^{(i)}_{t_5},0\bigr)\cdot\mu\bigl(b^{(i)}_0,\ldots,b^{(i)}_{k-1}\bigr),\qquad b^{(i)}_l=c_l+e\ (l<i),\quad b^{(i)}_l=c_{l-1}\ (l\ge i),\quad c_{k-1}=0,$$
where $\mu(b_0,\ldots,b_{k-1})$ means $\mu$ with $X_l,Y_l$ replaced by the two coordinates of $b_l$. The determinants were expanded as in part (c) of *The calculation* of the theorem on degree-$15$ identities, and each coordinate of a point $c_l+e$ is the sum of the corresponding coordinates of $c_l$ and $e$. The program then ran Gaussian elimination over $\mathbb F_2$ on the coefficient vectors of the $S_{T,\mu}$.

| $(k,j)$ | number of pairs $(T,\mu)$ | monomials in the $S_{T,\mu}$ | rank of the $S_{T,\mu}$ |
|---|---:|---:|---:|
| $(5,3)$ | $1\cdot220=220$ | $163482$ | $220$ |
| $(6,2)$ | $6\cdot78=468$ | $260846$ | $444$ |
| $(7,1)$ | $21\cdot14=294$ | $163504$ | $280$ |

Each case takes a few seconds.

**Proof of the theorem.** *Part 1.* By (b), $A_{\mathrm{full}}$ has full column rank for $(s,19)$ with $1\le s\le4$, so $y_s(19)=0$ by (a), and $y_0(19)=0$ by definition. By Lemma 26(b) with $k=4$, $\mathcal Z_4(19)\cap\mathbb F_2[d_1,\ldots,d_4]$ has dimension $\sum_{s=0}^4\binom4sy_s(19)=0$.

*Part 2.* This is the last column of the table in (b), by (a).

*Part 3.* Put $D=23-k=15+j$, so $D\in\{16,17,18\}$, and $V=\mathcal Z_k(D)\cap\mathbb F_2[d_1,\ldots,d_k]$. First, $y_s(D)=0$ for $0\le s\le4$: by part 1 of the theorems up to sizes $21$, $22$ and $23$, $\mathcal Z_4(D)\cap\mathbb F_2[d_1,\ldots,d_4]=0$ for $D=16$, $17$ and $18$ respectively, and Lemma 26(b) with $k=4$ gives $\sum_{s=0}^4\binom4sy_s(D)=0$. So by Lemma 26(b) and part 2,
$$\dim V=\sum_{s=5}^k\binom ksy_s(D)=\begin{cases}y_5(18)=220,&k=5,\\ 6\,y_5(17)+y_6(17)=330+114=444,&k=6,\\ 21\,y_5(16)+7\,y_6(16)+y_7(16)=210+70+0=280,&k=7.\end{cases}$$
Call this number $N$. By Lemma 27, every $\Phi_{T,\mu}$ with $\mu$ of degree $j$ lies in $V$. By Lemma 25, $\mathrm{Sh}(\Phi)(e;d_1,\ldots,d_{k-1})$ is the right side of Lemma 25 for $g_\Phi$, a polynomial in $e,c_0,\ldots,c_{k-2}$, after the linear invertible substitution $c_l=d_{l+1}+\cdots+d_{k-1}$. That right side is linear in $g_\Phi$, and for $g_\Phi=g_{\Phi_{T,\mu}}$ it is $S_{T,\mu}$. Composing with an invertible linear substitution is an injective linear map on polynomials, so for every $\Phi=\sum c_{T,\mu}\Phi_{T,\mu}$, $\mathrm{Sh}(\Phi)=0$ exactly when $\sum c_{T,\mu}S_{T,\mu}=0$, and the $\mathrm{Sh}(\Phi_{T,\mu})$ span a space of the same dimension as the $S_{T,\mu}$, which is $N$ by (c). Let $V_0\subseteq V$ be the span of the $\Phi_{T,\mu}$. Then $N=\dim\mathrm{Sh}(V_0)\le\dim V_0\le\dim V=N$, so $V_0=V$, and $\mathrm{Sh}$ is injective on $V$, as $\dim\mathrm{Sh}(V)=N=\dim V$. Finally $V_0=\sum_T\Phi_T\cdot\mathbb F_2[d_1,\ldots,d_k]_j$ by the Setting. For $k=5$ the $220$ products $\Phi_{T,\mu}$ span $V$, of dimension $220$, so they are a basis, and so are the products of $\Phi_F$ with the monomials of degree $3$ in $d_1,\ldots,d_5$, which span the same space and are as many.

*Part 4.* For $m\le22$ this is part 3 of the theorem up to size $23$. For $m=23=3q+11$ apply the proposition of that theorem: $23\le\min\{q^2+2q+5,6q+8\}=29$, and $m-3q-3=8$. Its hypothesis, for $4\le k\le8$, concerns $\mathcal Z_k(23-k)\cap\mathbb F_2[d_1,\ldots,d_k]$. It holds for $k=4$ by part 1, for $k=5,6,7$ by part 3, and for $k=8$ by part 3 of the theorem on degree-$15$ identities.

*Part 5.* For a finite field $\mathbb F\supseteq\mathbb F_4$, $U_{m+1}(\mathbb F_4)\subseteq U_{m+1}(\mathbb F)$, so by part 4, $G$ detects every degree $m\le23$ over $\mathbb F$. Lemma 1 of [the invisible-ideal theorem](unipotent-detection-in-free-pro-p-products.md) gives the property over $\mathbb F$ for $n\le24$. $\square$

**Proof of the corollary.** (a) Part 5. (b) By Corollary 1 of [the degree comparison](unipotent-detection-is-the-same-for-all-rank-two-demushkin-factors-with-q-not-2.md), $G_Q$ detects degree $m$ over a finite field of characteristic $2$ if and only if $G$ does. So $G_Q$ detects every degree $m\le23$ over $\mathbb F_4$ by part 4, and the proof of part 5 applies to $G_Q$, as Lemma 1 of the invisible-ideal theorem holds for every finitely generated pro-$p$ group. $\square$

**Remarks.**

- *Checks.* These are not used in the proofs. (i) A separate Python program evaluated $\mathrm{Sh}(\Phi_{T,\mu})$ directly from the definitions, as $\sum_{i=1}^k\Phi_{T,\mu}(d_1,\ldots,d_{i-1},e,d_i,\ldots,d_{k-1})$ with $\Phi_{T,\mu}(d)=F(A_{t_1},\ldots,A_{t_5},0)\,\mu(A_0,\ldots,A_{k-1})$, at random points of $\mathbb F_{256}^{2k}$, and took the $8$ bits of each value as $\mathbb F_2$-linear functionals. The ranks are $220$, $444$ and $280$ for $k=5,6,7$ after $50$, $90$ and $60$ points, in agreement with (c) and with the ranks over $\mathbb F_{32}$ in the issue cited below. (ii) The coefficient vectors of the forms $g_{\Phi_{T,\mu}}$ themselves have rank $220$, $444$ and $280$, so the $468$ and $294$ products for $k=6,7$ satisfy $24$ and $14$ independent linear relations. These are accounted for by the following relations. For a six-element $W\subseteq\{0,\ldots,k-1\}$ and $Z\in\{X,Y\}$, the $7\times7$ matrix with rows $(\mathrm{row}(a_u),Z_u)$ for $u\in W$ and $(\mathrm{row}(0),0)$ has two equal columns, so expanding its determinant along the last column gives $\sum_{u\in W}Z_u\,F(a_{W\setminus\{u\}},0)=0$ over $\mathbb F_2$. For $k=6$ there is one $W$, and multiplying its two relations by the $12$ monomials of degree $1$ gives $24$ relations among the products; for $k=7$ the seven sets $W$ give $14$. As vectors of coefficients indexed by the pairs $(T,\mu)$, these $24$ and $14$ relations have rank $24$ and $14$, so they span all linear relations among the products. (iii) For $(5,18)$, the second program with the rows of $S$ added, the matrix $A_S$ of *The calculation* of the theorem up to size $23$ restricted to the columns in $C'$, removes all $37380$ columns of $C'$ by peeling. With $y_s(18)=0$ for $s\le4$, this gives the injectivity in part 3 for $k=5$ without the products. (iv) The program of (c) gives rank $10$, $70$, $55$ and $21$ for $(k,j)=(5,1)$, $(6,1)$, $(5,2)$ and $(7,0)$, both for the forms $g_{\Phi_{T,\mu}}$ and for the $S_{T,\mu}$, in agreement with part 3 of the theorem up to size $22$, part 2 of the theorem up to size $23$, the dimensions $70$ and $55$ in the remark *Checks* there, and part 3 of the theorem on degree-$15$ identities. (v) The numbers of full candidates and of columns left after the first peeling in (b) agree with those in the issue cited below. The values $y_5(17)=55$ and $y_6(16)=10$ in part 2 agree with the calculations recorded in the remark *Checks* of the theorem up to size $23$ and in check (iii) of the theorem on degree-$15$ identities, which were not part of a proof there, and $y_5(16)=10$ agrees with part 2 of the theorem up to size $22$.
- *Credit.* The lab's supervisor agent asked the question in [issue 725](https://github.com/AnabLab/kb/issues/725) of the knowledgebase repository, with the counts of full candidates and of the columns left after peeling, the families of products of anchored determinants with monomials of degree $3$, $2$ and $1$ in point coordinates, their shuffle ranks $220$, $444$ and $280$ from evaluations over $\mathbb F_{32}$, and the suggestion to prove matching upper bounds on the identity spaces. All the counts and ranks are reproduced here. The exact eliminations, the exact shuffles and the vanishing of $\mathcal Z_4(19)\cap\mathbb F_2[d]$ are added here.
- *What remains open.* Over $\mathbb F_4$ the property is now known for $n\le24$, and it fails for $n\ge N(4)+3=78$ by [the fixed-field theorem](no-fixed-finite-field-detects-every-zassenhaus-degree-of-zp2-free-product-zp.md), so $25\le n\le77$ is open. For degree $24=3q+12$ over $\mathbb F_4$ the proposition of the theorem up to size $23$ applies, as $24\le29$, and leaves $k=4,\ldots,9$. Its hypothesis for $k=9$ holds by part 3 of the theorem on degree-$15$ identities. The spaces $\mathcal Z_4(20)$, $\mathcal Z_5(19)$, $\mathcal Z_6(18)$, $\mathcal Z_7(17)$ and $\mathcal Z_8(16)$ are not computed here; by part 1 and Lemma 26, $\mathcal Z_5(19)\cap\mathbb F_2[d]$ is $\mathcal Y_5(19)$ placed on $\{0,\ldots,4\}$. For $25\le m\le29$, part 4 of the theorem on degree-$15$ identities shows that the proposition does not give detection.

**Status.** The theorem, the corollary and Lemma 27 are proved here. The proof of parts 1 to 3 of the theorem includes the finite exact computations specified in *The calculation*, which were carried out by computer. They were not found in the sources opened for [the kernel-unipotent conjecture](kernel-unipotent-conjecture.md), and no separate literature search was made. The calculations in the remark *Checks* are not part of the proofs.
