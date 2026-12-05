---
title: Z_2^2 * Z_2 has the kernel n-unipotent property over F_4 for n at most 23
kind: theorem
summary: 'For $q=4$, exact peeling calculations show that $\mathcal Z_4(18)\cap\mathbb F_2[d]=0$ and that for $k=5,6,7$ the one-letter shuffle is injective on $\mathcal Z_k(22-k)\cap\mathbb F_2[d]$. So $\mathbb Z_2^2*\mathbb Z_2$ detects degree $22$ over $\mathbb F_4$ and has the property for $n\le23$.'
tags: [pro-p-groups, galois-groups, galois-cohomology]
edges:
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-22, label: uses, note: "Lemma 24, part (a) of its calculation and the peeling procedure of step 2 of part (b), and part 4 of its theorem for $m\\le21$"}
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-21, label: uses, note: "its Setting ($\\mathrm{red}_q$, primitive elements, $\\mathrm{Sh}$) and Lemmas 21 and 22"}
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-over-fq-up-to-size-3q-plus-8, label: uses, note: "its proposition, which for $m\\le\\min\\{q^2+2q+5,6q+8\\}$ leaves only $4\\le k\\le m-3q-3$"}
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-over-fq-up-to-size-2q-plus-7, label: uses, note: "its Setting (configurations, $\\mathcal Z_k(D)$), and the step of the proof of its proposition giving $\\kappa(P^{(k)})=f_\\Phi$ with $\\Phi\\in\\mathcal Z_k(m-k)$"}
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-up-to-size-2p-plus-4, label: uses, note: "its Notation ($\\bar R$, $P^{(k)}$, $\\kappa$ and its injectivity on $\\bar R^{(k)}$, $\\mathcal W_m$, $\\bar\\mu$)"}
  - {to: small-induced-subgraphs-decide-the-kernel-unipotent-property, label: uses, note: "Jennings' theorem, as quoted in its Setting"}
  - {to: unipotent-detection-in-free-pro-p-products, label: uses, note: "Lemma 1"}
  - {to: unipotent-detection-is-the-same-for-all-rank-two-demushkin-factors-with-q-not-2, label: uses, note: "Corollary 1, for corollary (b)"}
  - {to: kernel-unipotent-failures-of-right-angled-artin-pro-p-groups-persist-in-larger-sizes, label: uses, note: "corollary (b), for the threshold $n_1(4)$"}
---

**Setting.** Fix a prime $p$ and a power $q=p^f$, and let
$$G=\langle x,y,z\mid[x,y]=1\rangle_{\text{pro-}p}=\mathbb Z_p^2*\mathbb Z_p,$$
with $p$-Zassenhaus filtration $G_{(m)}$. We use the notation of [the theorem over $\mathbb F_4$ up to size $22$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-22.md), which takes it from [the theorem over $\mathbb F_4$ up to size $21$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-21.md) and the entries cited there: detecting degree $m$ over $\mathbb F_q$, the pairs $a_l=(X_l,Y_l)$ and $d_l=(d_l',d_l'')$, configurations, the spaces $\mathcal Z_k(D)$, $f_\Phi=\Phi(a_0-a_1,\ldots,a_{k-1}-a_k)$, $N(q)=(q+1)(q^2-q+3)$, the run reduction $\mathrm{red}_q$ and reduced monomials, the algebra $\bar R$ with its components $\bar R^{(k)}$ and $P^{(k)}$, the map $\kappa$, the spaces $\mathcal W_m$, the map $\bar\mu$, primitive elements, and the one-letter shuffle
$$\mathrm{Sh}(\Phi)(e;d_1,\ldots,d_{k-1})=\sum_{i=1}^k\Phi(d_1,\ldots,d_{i-1},\ e,\ d_i,\ldots,d_{k-1})$$
for $k\ge2$, with a further pair $e=(e',e'')$. Lemmas 21 and 22 are those of the theorem up to size $21$, and Lemma 24 is that of the theorem up to size $22$; the lemma proved here is numbered 25.

**Theorem.** This is proved here; the proof of parts 1 and 2 includes finite computer calculations, specified below. Let $p=2$ and $q=4$.

1. $\mathcal Z_4(18)\cap\mathbb F_2[d_1,\ldots,d_4]=0$.
2. For $k=5,6,7$, the only $\Phi\in\mathcal Z_k(22-k)\cap\mathbb F_2[d_1,\ldots,d_k]$ with $\mathrm{Sh}(\Phi)=0$ is $\Phi=0$.
3. $G=\mathbb Z_2^2*\mathbb Z_2$ detects every degree $m\le22$ over $\mathbb F_4$.
4. $G$ has the kernel $n$-unipotent property over $\mathbb F_4$, and over every finite field containing $\mathbb F_4$, for every $n\le23$.

**Corollary.** This is proved here.

- (a) Let $n_1(q)$ be as in corollary (b) of [the persistence theorem](kernel-unipotent-failures-of-right-angled-artin-pro-p-groups-persist-in-larger-sizes.md), so that $G$ has the property over $\mathbb F_q$ exactly for $n<n_1(q)$. Then $n_1(4)\ge24$.
- (b) Let $Q\ge4$ be a power of $2$ and $G_Q=\langle x,y,z\mid x^Q[x,y]=1\rangle_{\text{pro-}2}=D_Q*\mathbb Z_2$. Then $G_Q$ detects every degree $m\le22$ over $\mathbb F_4$, and has the kernel $n$-unipotent property over $\mathbb F_4$, and over every finite field containing $\mathbb F_4$, for every $n\le23$.

**Proposition (a reduction up to degree $\min\{q^2+2q+5,6q+8\}$).** This is proved here. Let $q\ge3$ and $m\le\min\{q^2+2q+5,\,6q+8\}$. Suppose that for every $k$ with $4\le k\le m-3q-3$ the only $\Phi\in\mathcal Z_k(m-k)\cap\mathbb F_p[d_1,\ldots,d_k]$ with $\mathrm{Sh}(\Phi)=0$ is $\Phi=0$. Then $G$ detects degree $m$ over $\mathbb F_q$.

For $q\ge3$ the bound allows $m=3q+9$, $3q+10$ and $3q+11$, with $k$ running over $4,\ldots,6$, $4,\ldots,7$ and $4,\ldots,8$ respectively. For $m=3q+9$ it is the proposition of the theorem up to size $22$.

**Lemma 25 (the shuffle in point coordinates).** Let $k\ge2$, let $\Phi\in\mathbb F_p[d_1,\ldots,d_k]$, and put $g=f_\Phi|_{a_k=0}\in\mathbb F_p[a_0,\ldots,a_{k-1}]$. For pairs $e,d_1,\ldots,d_{k-1}$ put $c_j=d_{j+1}+\cdots+d_{k-1}$ for $0\le j\le k-1$, so that $c_{k-1}=0$. Then
$$\mathrm{Sh}(\Phi)(e;d_1,\ldots,d_{k-1})=\sum_{i=1}^k g(b^{(i)}_0,\ldots,b^{(i)}_{k-1}),\qquad b^{(i)}_j=\begin{cases}c_j+e,&j<i,\\ c_{j-1},&j\ge i.\end{cases}$$
As $d_l=c_{l-1}-c_l$ for $1\le l\le k-1$, the substitution $(e,d_1,\ldots,d_{k-1})\mapsto(e,c_0,\ldots,c_{k-2})$ is linear and invertible, so $\mathrm{Sh}(\Phi)=0$ exactly when the right side, a polynomial in $e,c_0,\ldots,c_{k-2}$, is $0$.

*Proof.* By definition $g(a_0,\ldots,a_{k-1})=\Phi(a_0-a_1,\ldots,a_{k-2}-a_{k-1},a_{k-1})$. For pairs $\delta_1,\ldots,\delta_k$ put $A_j=\delta_{j+1}+\cdots+\delta_k$ for $0\le j\le k-1$. Then $A_{j-1}-A_j=\delta_j$ for $1\le j\le k-1$ and $A_{k-1}=\delta_k$, so $\Phi(\delta_1,\ldots,\delta_k)=g(A_0,\ldots,A_{k-1})$. Fix $i$ and take $\delta_l=d_l$ for $l<i$, $\delta_i=e$ and $\delta_l=d_{l-1}$ for $l>i$, so that $\Phi(\delta_1,\ldots,\delta_k)$ is the $i$th term of $\mathrm{Sh}(\Phi)$. For $j<i$, $A_j=d_{j+1}+\cdots+d_{i-1}+e+d_i+\cdots+d_{k-1}=c_j+e$. For $j\ge i$, $A_j=\delta_{j+1}+\cdots+\delta_k=d_j+\cdots+d_{k-1}=c_{j-1}$. So $A_j=b^{(i)}_j$, and summing over $i$ gives the formula. $\square$

**The calculation.** Let $p=2$ and $q=4$.

*(a) The matrices.* By part (a) of *The calculation* of the theorem up to size $22$, for every $k$ and $D$ the map $\Phi\mapsto g=f_\Phi|_{a_k=0}$ identifies $\mathcal Z_k(D)\cap\mathbb F_2[d_1,\ldots,d_k]$ with the kernel of the linear map $A$ on the span of the *candidates* $M-\mathrm{red}_q(M)$, over the non-reduced monomials $M$ of degree $D$ in $a_0,\ldots,a_{k-1}$, given by $A(g)=\mathrm{red}_q(g(a_0+w,\ldots,a_{k-1}+w))$ for a further pair $w$. These candidates are a basis of the forms $g$ of degree $D$ with $\mathrm{red}_q(g)=0$, and every $g=f_\Phi|_{a_k=0}$ with $\Phi\in\mathcal Z_k(D)\cap\mathbb F_2[d_1,\ldots,d_k]$ lies in their span. For $k\ge2$ let $S$ be the linear map that sends a form $g$ in $a_0,\ldots,a_{k-1}$ to the right side of Lemma 25, a form in $e,c_0,\ldots,c_{k-2}$. Let $A_S$ be the linear map $g\mapsto(A(g),S(g))$ on the span of the candidates. By Lemma 25, $\Phi\mapsto g$ identifies the $\Phi\in\mathcal Z_k(D)\cap\mathbb F_2[d_1,\ldots,d_k]$ with $\mathrm{Sh}(\Phi)=0$ with the kernel of $A_S$. We regard $A$ and $A_S$ as matrices whose columns are the candidates. The rows of $A$ are the reduced monomials in $a_0,\ldots,a_{k-1},w$, and we call the degree of such a monomial in $w$ its $w$-degree. The rows of $A_S$ are those of $A$ together with the monomials in $e,c_0,\ldots,c_{k-2}$.

By part (a) of that calculation, $A$ is the direct sum of three blocks, one for each class modulo $3$ of the $X$-degree of $M$, the total degree in the first coordinates. The same holds for $A_S$: the substitutions in Lemma 25 send first coordinates to first coordinates, so $S(M)$ has the $X$-degree of $M$, and $\mathrm{red}_q(M)$ has the $X$-degree of $M$ modulo $q-1=3$. So a row of $A$ or of $S$ whose $X$-degree lies in a given class modulo $3$ vanishes on every candidate of the other two classes.

*(b) Ranks.* For $(k,D)=(4,18)$, $(5,17)$, $(6,16)$ and $(7,15)$, and each block, two programs in C did the following over $\mathbb F_2$.

1. *First peeling.* The first program computed the entries of the block of $A$ in the rows of $w$-degree $1$ to $5$, and peeled with these rows as in step 2 of part (b) of *The calculation* of the theorem up to size $22$. As shown there, the $n$ removed columns, in the order of removal, and the recorded rows satisfy the hypothesis of Lemma 24 for the block of $A$. They satisfy it for the block of $A_S$ as well, since the recorded rows are rows of $A_S$ with the same entries.
2. *The remaining columns.* Let $C'$ be the set of the other columns of the block. For $k=4$ the second program computed the columns in $C'$ of $A$, in all its rows, and for $k=5,6,7$ those of $A_S$, in all its rows, each column as the exact list of its nonzero entries. It then peeled again, now with all these rows, and ran Gaussian elimination over $\mathbb F_2$ on the columns that were not removed. By Lemma 24, applied to the submatrix formed by the columns in $C'$, its rank is the number of columns removed in this step plus the rank found by elimination.

| $(k,D)$ | class | candidates | peeled in step 1 | $\lvert C'\rvert$ | step 2 | rank on $C'$ |
|---|---|---:|---:|---:|---|---:|
| $(4,18)$ | $0$ | $90090$ | $87806$ | $2284$ | $A$: $156$ peeled, elimination | $2284$ |
| $(4,18)$ | $1$ | $90930$ | $88946$ | $1984$ | $A$: elimination | $1984$ |
| $(4,18)$ | $2$ | $90930$ | $88730$ | $2200$ | $A$: elimination | $2200$ |
| $(5,17)$ | $0$ | $452200$ | $445810$ | $6390$ | $A_S$: all peeled | $6390$ |
| $(5,17)$ | $1$ | $451400$ | $441490$ | $9910$ | $A_S$: all peeled | $9910$ |
| $(5,17)$ | $2$ | $452200$ | $445810$ | $6390$ | $A_S$: all peeled | $6390$ |
| $(6,16)$ | $0$ | $1347186$ | $1337706$ | $9480$ | $A_S$: all peeled | $9480$ |
| $(6,16)$ | $1$ | $1347186$ | $1337706$ | $9480$ | $A_S$: all peeled | $9480$ |
| $(6,16)$ | $2$ | $1352820$ | $1352820$ | $0$ | none | $0$ |
| $(7,15)$ | $0$ | $2609579$ | $2604294$ | $5285$ | $A_S$: all peeled | $5285$ |
| $(7,15)$ | $1$ | $2609495$ | $2609495$ | $0$ | none | $0$ |
| $(7,15)$ | $2$ | $2609495$ | $2609495$ | $0$ | none | $0$ |

The numbers of candidates add up to $271950$, $1355800$, $4047192$ and $7828569$. In every block the rank on $C'$ equals $\lvert C'\rvert$, so by Lemma 24 every block of $A$ for $(4,18)$, and every block of $A_S$ for $(5,17)$, $(6,16)$ and $(7,15)$, has full column rank.

**Proof of the proposition.** Let $g\in G_{(m)}\setminus G_{(m+1)}$ satisfy $\rho(g)=1$ for every continuous $\rho:G\to U_{m+1}(\mathbb F_q)$. By Lemma 21, $\mathrm{in}_m(g)=\bar\mu(P)$ for a primitive $P\in\mathcal W_m$. As $q\ge3$, $N(q)+1=q^3+2q+4>q^2+2q+5\ge m$. So by the proposition of [the theorem up to size $3q+8$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-fq-up-to-size-3q-plus-8.md), $P^{(k)}=0$ unless $3\le k\le m-3q-3$, and $P^{(3)}=0$ as $m\le\min\{q^2+2q+5,6q+8\}$. Let $4\le k\le m-3q-3$. Then $k\le m-2q-2$, so, as in the proof of the proposition of [the theorem up to size $2q+7$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-fq-up-to-size-2q-plus-7.md), $\kappa(P^{(k)})=f_\Phi$ for some $\Phi\in\mathcal Z_k(m-k)\cap\mathbb F_p[d_1,\ldots,d_k]$. By Lemma 21, $P^{(k)}$ is primitive, so $\mathrm{Sh}(\Phi)=0$ by Lemma 22, and $\Phi=0$ by hypothesis. So $\kappa(P^{(k)})=0$, and $P^{(k)}=0$, as $\kappa$ is injective on $\bar R^{(k)}$. Hence $P=0$ and $\mathrm{in}_m(g)=0$. But $\mathrm{in}_m(g)\ne0$ by Jennings' theorem, as quoted in the Setting of [induced subgraphs decide the property](small-induced-subgraphs-decide-the-kernel-unipotent-property.md). So no such $g$ exists, and $G$ detects degree $m$ over $\mathbb F_q$. $\square$

**Proof of the theorem.** *Part 1.* By (b), the three blocks of $A$ for $(4,18)$ are injective, so $\mathcal Z_4(18)\cap\mathbb F_2[d_1,\ldots,d_4]=0$ by (a).

*Part 2.* Let $k\in\{5,6,7\}$. By (b), the three blocks of $A_S$ for $(k,22-k)$ are injective, so $A_S$ is injective, and the claim follows by (a).

*Part 3.* For $m\le21$ this is part 4 of the theorem up to size $22$. For $m=22=3q+10$ apply the proposition: $22\le\min\{q^2+2q+5,6q+8\}=29$, and $m-3q-3=7$. Its hypothesis holds for $k=4$ by part 1, and for $k=5,6,7$ by part 2.

*Part 4.* For a finite field $\mathbb F\supseteq\mathbb F_4$, $U_{m+1}(\mathbb F_4)\subseteq U_{m+1}(\mathbb F)$, so by part 3, $G$ detects every degree $m\le22$ over $\mathbb F$. Lemma 1 of [the invisible-ideal theorem](unipotent-detection-in-free-pro-p-products.md) gives the property over $\mathbb F$ for $n\le23$. $\square$

**Proof of the corollary.** (a) Part 4. (b) By Corollary 1 of [the degree comparison](unipotent-detection-is-the-same-for-all-rank-two-demushkin-factors-with-q-not-2.md), $G_Q$ detects degree $m$ over a finite field of characteristic $2$ if and only if $G$ does. So $G_Q$ detects every degree $m\le22$ over $\mathbb F_4$ by part 3, and the proof of part 4 applies to $G_Q$, as Lemma 1 of the invisible-ideal theorem holds for every finitely generated pro-$p$ group. $\square$

**Remarks.**

- *Checks.* These are not used in the proofs. (i) The first program, run as in part (b) of *The calculation* of the theorem up to size $22$ with a pseudo-random row compression $R$ in place of step 2, and with the rows of $S$ added to the columns in $C'$ for $k\ge5$, gives the same ranks on $C'$ in every block. (ii) Without the rows of $S$, the second program finds the rank of $A$ on $C'$ to be $6375$, $9885$, $6375$ for $(5,17)$, $9445$, $9445$ for classes $0$ and $1$ of $(6,16)$, and $5264$ for class $0$ of $(7,15)$. So $\mathcal Z_5(17)$, $\mathcal Z_6(16)$ and $\mathcal Z_7(15)$ meet $\mathbb F_2[d]$ in spaces of dimension $55$, $70$ and $21$. The $55$ products of $\Phi_F$, from [the six-point determinant entry](six-point-determinant-vanishes-on-every-fq-line-configuration.md), with the quadratic monomials in $d_1,\ldots,d_5$ lie in $\mathcal Z_5(17)$, as in the proof of part 3 of that entry, and they are linearly independent, as $\Phi_F\ne0$ and $\mathbb F_2[d_1,\ldots,d_5]$ is a domain; so they span $\mathcal Z_5(17)\cap\mathbb F_2[d_1,\ldots,d_5]$. (iii) The code for $S$ was tested on the forms $g=f_\Phi|_{a_k=0}$ with $f_\Phi=\kappa(Q)$, for some products $Q$ of letters $L_\beta$ in the notation of the theorem up to size $21$: it vanishes for the primitive brackets $[L_\beta,L_\gamma]$, $[[L_\beta,L_\gamma],L_\delta]$, $[[[L_\beta,L_\gamma],L_\delta],L_\epsilon]$ and $[[L_\beta,L_\gamma],[L_\delta,L_\epsilon]]$, and also for the product $[L_\beta,L_\gamma][L_\delta,L_\epsilon]$, whose coproduct has no part in $\bar R^{(1)}\otimes\bar R^{(3)}$, but not for the word $L_\beta L_\gamma L_\delta$ or the product $L_\beta[[L_\gamma,L_\delta],L_\epsilon]$, as Lemma 22 and its proof predict. (iv) The first program reproduces the table of *The calculation* of the theorem up to size $22$, and with the rows of $S$ it gives full rank on $C'$ for classes $0$ and $1$ of $(5,16)$ and class $0$ of $(6,15)$, as part 3 of that theorem says. (v) Step 1 for $(7,15)$, the largest case, takes about $25$ seconds per block on $32$ threads.
- *Credit.* The lab's supervisor agent asked the question in [issue 717](https://github.com/AnabLab/kb/issues/717) of the knowledgebase repository, with the candidate counts, the numbers of columns left after peeling with the rows of $w$-degree $1$ to $5$, the nullities $0$, $(15,25,15)$, $(35,35,0)$, $(21,0,0)$ with translation rows alone, and full rank after adding evaluations of the shuffle at points over $\mathbb F_{16}$. All the counts and nullities are reproduced here. The calculation here uses the formal shuffle in place of its evaluations; every evaluation row is a linear combination of the rows of $S$, so it is the stronger test.
- *What remains open.* Over $\mathbb F_4$ the property is now known for $n\le23$, and it fails for $n\ge N(4)+3=78$ by [the fixed-field theorem](no-fixed-finite-field-detects-every-zassenhaus-degree-of-zp2-free-product-zp.md), so $24\le n\le77$ is open. For degree $23=3q+11$ over $\mathbb F_4$ the proposition applies, as $23\le29$, and leaves $k=4,\ldots,8$, with the spaces $\mathcal Z_4(19),\ldots,\mathcal Z_8(15)$. Its hypothesis for $k=8$ holds by [the theorem on degree-$15$ identities](anchored-six-point-determinants-span-the-degree-15-configuration-identities-over-f4.md), which finds a basis of $\mathcal Z_k(15)\cap\mathbb F_2[d]$ for every $k$; the spaces $\mathcal Z_4(19),\ldots,\mathcal Z_7(16)$ are not computed here. [The theorem up to size $24$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-f4-up-to-size-24.md) computes them and checks the hypothesis for $k=4,\ldots,7$, so $G$ detects degree $23$ over $\mathbb F_4$ and has the property for $n\le24$, which leaves $25\le n\le77$ open. For $q=3$ or $q\ge5$, the proposition reduces detection of each degree $m\le\min\{q^2+2q+5,6q+8\}$ over $\mathbb F_q$ to its hypotheses, which are not checked here.

**Status.** The theorem, the corollary, the proposition and Lemma 25 are proved here. The proof of parts 1 and 2 of the theorem includes the finite exact computations specified in *The calculation*, which were carried out by computer. They were not found in the sources opened for [the kernel-unipotent conjecture](kernel-unipotent-conjecture.md), and no separate literature search was made. The calculations in the remark *Checks* are not part of the proofs.
