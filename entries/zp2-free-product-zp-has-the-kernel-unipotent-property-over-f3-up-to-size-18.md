---
title: Z_3^2 * Z_3 has the kernel n-unipotent property over F_3 for n at most 18
kind: theorem
summary: 'Over $\mathbb F_3$, no nonzero degree-$13$ form in four difference pairs vanishes on all line configurations; in five pairs and degree $12$ only multiples of the six-point determinant do, and reversal excludes them. So $\mathbb Z_3^2*\mathbb Z_3$ has the property over $\mathbb F_3$ up to $n=18$.'
tags: [pro-p-groups, galois-groups, galois-cohomology]
edges:
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-over-f3-up-to-size-16, label: uses, note: "the proposition with $q=3$ and $m=16,17$, and part 2 of the theorem for the degrees $m\\le15$"}
  - {to: zp2-free-product-zp-at-p-3-has-the-kernel-unipotent-property-up-to-size-15, label: uses, note: "the space $\\mathcal V_m$, Lemma B(a), Lemma C, $\\mathrm{red}_q$, and the choice of $P\\in\\mathcal V_m$ in the proof of its theorem"}
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-over-fq-up-to-size-2q-plus-7, label: uses, note: "its Setting ((Z), $\\mathcal Z_k(D)$, and $\\Phi\\in\\mathcal Z_k(D)$ exactly when $\\mathrm{red}_q(f_\\Phi)=0$), and the proof of its proposition"}
  - {to: six-point-determinant-vanishes-on-every-fq-line-configuration, label: uses, note: "$\\Phi_F$ and part 2 of its theorem, for part 2 here, and the product argument in the proof of its part 3, for part 1"}
  - {to: zp2-free-product-zp-has-the-kernel-unipotent-property-up-to-size-2p-plus-4, label: uses, note: "the definition of $\\kappa$ on words, and the proof of Lemma 2, for the choice of $P\\in\\mathcal V_m$"}
  - {to: unipotent-detection-in-free-pro-p-products, label: uses, note: "Lemma 1"}
  - {to: small-induced-subgraphs-decide-the-kernel-unipotent-property, label: uses, note: "Jennings' theorem, as quoted in its Setting"}
  - {to: unipotent-detection-is-the-same-for-all-rank-two-demushkin-factors-with-q-not-2, label: uses, note: "Corollary 1, to transfer detection to $D_Q*\\mathbb Z_3$, and the fields of its Corollary 2"}
  - {to: kernel-unipotent-conjecture-fails-for-zp2-free-product-zp, label: uses, note: "Corollary 1, for the field"}
  - {to: kernel-unipotent-failures-of-right-angled-artin-pro-p-groups-persist-in-larger-sizes, label: uses, note: "corollary (b), for the threshold $n_1(3)$"}
  - {to: kernel-unipotent-conjecture, label: addresses, note: "For the field $K$ with $G_K(3)\\cong\\mathbb Z_3^2*\\mathbb Z_3$, the equality holds for $n\\le18$."}
---

**Setting.** Let $p=q=3$ and
$$G=\langle x,y,z\mid[x,y]=1\rangle_{\text{pro-}3}=\mathbb Z_3^2*\mathbb Z_3,$$
with its $3$-Zassenhaus filtration $G_{(m)}$. *Detecting degree $m$ over $\mathbb F_3$* is as in [the theorem over $\mathbb F_3$ up to size $16$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-f3-up-to-size-16.md), whose notation we use: condition (Z), the spaces $\mathcal Z_k(D)$ of forms of degree $D$ in $k$ difference pairs $d_l=(d_l',d_l'')$ that vanish on every configuration over $\mathbb F_3$, $f_\Phi=\Phi(a_0-a_1,\ldots,a_{k-1}-a_k)$ for pairs $a_l=(X_l,Y_l)$, and the group-theoretic notation ($\bar R$, $P^{(k)}$, $\kappa$, $\mathcal W_m$, $\bar\mu$). From [the calculation for $p=3$](zp2-free-product-zp-at-p-3-has-the-kernel-unipotent-property-up-to-size-15.md) we use the run reduction $\mathrm{red}_3$, the spaces $\mathcal V_m\subseteq\mathcal W_m$ spanned by iterated brackets and cubes of $X,Y,Z$, Lemma B(a) ($\mathcal V_m=\bigoplus_k\mathcal V_m^{(k)}$), and Lemma C: for $P\in\mathcal V_m^{(k)}$ there is a unique $\Phi_P\in\mathbb F_3[d_1,\ldots,d_k]$ with $\kappa(P)=f_{\Phi_P}$, and it is zero or homogeneous of degree $m-k$. By the Setting of [the theorem up to size $2q+7$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-fq-up-to-size-2q-plus-7.md), a form $\Phi$ with coefficients in $\mathbb F_3$ lies in $\mathcal Z_k(D)$ exactly when $\mathrm{red}_3(f_\Phi)=0$. Let $\Phi_F\in\mathcal Z_5(12)$ be the six-point determinant of [the six-point theorem](six-point-determinant-vanishes-on-every-fq-line-configuration.md) for $q=3$.

On $\mathbb F_3[d_1,\ldots,d_k]$ let $\tau$ and $\sigma$ be the ring automorphisms with
$$(\tau\Phi)(d_1,\ldots,d_k)=\Phi(d_k,\ldots,d_1),\qquad\sigma:\ d_l'\leftrightarrow d_l''\ \text{ for every }l.$$
They are commuting involutions that permute monomials. The *parity* of a monomial is its total degree in $d_1',\ldots,d_k'$ modulo $2$. Let $\mathcal Z_k(D)_3=\mathcal Z_k(D)\cap\mathbb F_3[d_1,\ldots,d_k]$.

**Theorem.** This is proved here; the proof of parts 1 and 2 includes a finite computer calculation, specified completely below.

1. $\mathcal Z_4(13)_3=0$ and $\mathcal Z_4(12)_3=0$.
2. $\mathcal Z_5(12)_3=\mathbb F_3\,\Phi_F$, and $\tau\Phi_F=-\Phi_F$. So the only $\Phi\in\mathcal Z_5(12)_3$ with $\tau\Phi=\Phi$ is $0$.
3. $G$ detects degrees $16$ and $17$ over $\mathbb F_3$, and so every degree $m\le17$.
4. $G$ has the kernel $n$-unipotent property over $\mathbb F_3$, and over every finite field of characteristic $3$, for every $n\le18$.

**Corollary.** This is proved here.

- (a) Let $K$ be the field of Corollary 1 of [the counterexample](kernel-unipotent-conjecture-fails-for-zp2-free-product-zp.md) for $p=3$, which contains a primitive cube root of unity and has $G_K(3)\cong G$. Then $G_K(3)$ satisfies the equality of the [kernel-unipotent conjecture](kernel-unipotent-conjecture.md) for every $n\le18$.
- (b) Let $n_1(3)$ be as in corollary (b) of [the persistence theorem](kernel-unipotent-failures-of-right-angled-artin-pro-p-groups-persist-in-larger-sizes.md), so that $G$ has the property over $\mathbb F_3$ exactly for $n<n_1(3)$. Then $19\le n_1(3)\le40$.
- (c) Let $Q\ge3$ be a power of $3$ and $G_Q=\langle x,y,z\mid x^Q[x,y]=1\rangle_{\text{pro-}3}=D_Q*\mathbb Z_3$. Then $G_Q$ detects every degree $m\le17$ over $\mathbb F_3$, and has the kernel $n$-unipotent property over $\mathbb F_3$, and over every finite field of characteristic $3$, for every $n\le18$. The fields $K$ with $G_K(3)\cong G_Q$ named in Corollary 2 of [the degree comparison](unipotent-detection-is-the-same-for-all-rank-two-demushkin-factors-with-q-not-2.md) satisfy the equality of the conjecture for $n\le18$.

**Lemma 13 (word reversal).** Let $\iota$ be the linear map on $\mathbb F_3\langle X,Y,Z\rangle$ that reverses each word.

- (a) $\iota$ induces a linear anti-automorphism of $\bar R$, again written $\iota$, which fixes $X,Y,Z$ and preserves the degree and the number of letters $Z$. It acts on $\mathcal V_m$ as multiplication by $(-1)^{m-1}$.
- (b) For $Q\in\bar R^{(k)}$, $\kappa(\iota Q)(a_0,\ldots,a_k)=\kappa(Q)(a_k,\ldots,a_0)$.
- (c) For $k\ge1$ and $P\in\mathcal V_m^{(k)}$, $\tau\Phi_P=(-1)^{k-1}\Phi_P$.

*Proof.* (a) Reversal satisfies $\iota(UV)=\iota(V)\iota(U)$ for words, hence for all elements. It sends $U(XY-YX)V$ to $-\iota(V)(XY-YX)\iota(U)$, so it preserves the ideal $(XY-YX)$ and induces an anti-automorphism of $\bar R$. It does not change how often each letter occurs. For $P,Q\in\bar R$, $\iota[P,Q]=\iota(Q)\iota(P)-\iota(P)\iota(Q)=-[\iota P,\iota Q]$ and $\iota(P^3)=(\iota P)^3$. We show $\iota P=(-1)^{m-1}P$ for $P\in\mathcal V_m$ by induction on $m$, for the spanning elements in the definition of $\mathcal V_m$. For $m=1$, $\iota$ fixes $X,Y,Z$. For $P\in\mathcal V_i$ and $Q\in\mathcal V_{m-i}$, $\iota[P,Q]=-(-1)^{i-1}(-1)^{m-i-1}[P,Q]=(-1)^{m-1}[P,Q]$. For $P\in\mathcal V_{m/3}$, $\iota(P^3)=(-1)^{3(m/3-1)}P^3=(-1)^{m-1}P^3$, as $3(m/3-1)=m-3$.

(b) By linearity it suffices to take a word $W=W_0ZW_1\cdots ZW_k$ with $W_0,\ldots,W_k$ words in $X,Y$. Then $\iota W=\iota(W_k)Z\cdots Z\iota(W_0)$, whose segment $l$ is $\iota(W_{k-l})$, with the same numbers of letters $X$ and $Y$ as $W_{k-l}$. By the definition of $\kappa$ in [the low-degree theorem](zp2-free-product-zp-has-the-kernel-unipotent-property-up-to-size-2p-plus-4.md), $\kappa(\iota W)=\prod_lX_l^{\#_X(W_{k-l})}Y_l^{\#_Y(W_{k-l})}$, which is $\kappa(W)$ with $a_l$ replaced by $a_{k-l}$ for every $l$. As $\kappa$ on $\bar R^{(k)}$ is computed on any lift to the free algebra, and $\iota$ preserves the ideal, the identity holds on $\bar R^{(k)}$.

(c) Let $D=m-k$. By (a), $\iota P\in\mathcal V_m^{(k)}$ and $\iota P=(-1)^{m-1}P$, so $\Phi_{\iota P}=(-1)^{m-1}\Phi_P$ by the uniqueness in Lemma C. By (b), as $a_{l}-a_{l-1}=-(a_{l-1}-a_l)$,
$$\kappa(\iota P)=\Phi_P(a_k-a_{k-1},\ldots,a_1-a_0)=(-1)^D(\tau\Phi_P)(a_0-a_1,\ldots,a_{k-1}-a_k),$$
so $\Phi_{\iota P}=(-1)^D\tau\Phi_P$, again by uniqueness. Hence $\tau\Phi_P=(-1)^{m-1-D}\Phi_P=(-1)^{k-1}\Phi_P$. $\square$

**Lemma 14 (blocks).** Let $k\ge1$ and $D\ge0$, and let $\mathcal Z=\mathcal Z_k(D)_3$.

- (a) $\mathcal Z$ is the direct sum of its intersections with the two parity classes, and $\tau\mathcal Z=\sigma\mathcal Z=\mathcal Z$. The automorphism $\tau$ preserves parity, and so does $\sigma$ if $D$ is even.
- (b) So $\mathcal Z$ is the direct sum of its intersections with the subspaces $S(\pi,\epsilon)$ of forms of parity $\pi$ with $\tau\Phi=\epsilon\Phi$, for $\pi\in\{0,1\}$ and $\epsilon=\pm1$. If $D$ is even, it is also the direct sum of its intersections with the subspaces $S(\pi,\epsilon,\eta)\subseteq S(\pi,\epsilon)$ of forms with $\sigma\Phi=\eta\Phi$, for $\eta=\pm1$.
- (c) For $k=5$ and $D=12$, $\Phi_F\in S(1,-1,-1)$.

*Proof.* (a) Write $\Phi=\Phi_0+\Phi_1$ by parity. The substitution $d_l\mapsto a_{l-1}-a_l$ preserves the degree in the $X$ variables, and $\mathrm{red}_3$ changes the $X$-exponent of a monomial by a multiple of $q-1=2$. So $\mathrm{red}_3(f_{\Phi_0})$ and $\mathrm{red}_3(f_{\Phi_1})$ involve monomials of different $X$-parities, and if their sum $\mathrm{red}_3(f_\Phi)$ is $0$, both are $0$. For $\tau$: the left side of (Z) for $\tau\Phi$ and $v=(v_0,\ldots,v_k)$ is
$$\Phi(s_{k-1}v_{k-1}-s_kv_k,\ldots,s_0v_0-s_1v_1)=(-1)^D\,\Phi(s_kv_k-s_{k-1}v_{k-1},\ldots,s_1v_1-s_0v_0),$$
which is $(-1)^D$ times the left side of (Z) for $\Phi$ and the configuration $(v_k,\ldots,v_0)$, with the variables $s_l$ renamed. For $\sigma$: the left side of (Z) for $\sigma\Phi$ and $v$ is the left side for $\Phi$ and the configuration obtained by swapping the two coordinates of every $v_l$. So $\tau$ and $\sigma$ preserve $\mathcal Z$. Finally, $\tau$ preserves the total degree of a monomial in the $d_l'$, while $\sigma$ replaces it by the total degree in the $d_l''$, which is $D$ minus it.

(b) The involutions $\tau,\sigma$ commute and $2$ is invertible in $\mathbb F_3$, so $\Phi=\sum_{\epsilon,\eta}\tfrac14(1+\epsilon\tau)(1+\eta\sigma)\Phi$, and each term lies in $\mathcal Z$ and in the right parity class if $\Phi$ does, by (a); likewise with $\tau$ alone.

(c) Every entry of $\mathrm{row}(a)=(1,X,Y,X^3,Y^3,X^3Y-XY^3)$ has monomials of $X$-degrees $0$, $1$, $0$, $3$, $0$ and $\{3,1\}$, so every monomial of $F$ has odd $X$-degree, and so has every monomial of $\Phi_F$, which is $F$ after a linear substitution of the $X$ variables among themselves and of the $Y$ variables among themselves. Swapping $X_i$ and $Y_i$ in every row swaps columns $2,3$ and columns $4,5$ and negates the last column, so it sends $F$ to $-F$; hence $\sigma\Phi_F=-\Phi_F$. Reversing the order of the six rows is a product of three transpositions, so $F(a_5,\ldots,a_0)=-F(a_0,\ldots,a_5)$. As in the proof of Lemma 13(c), $f_{\tau\Phi}=(-1)^Df_\Phi(a_k,\ldots,a_0)$ for every $\Phi$ of degree $D$; with $f_{\Phi_F}=F$ and $D=12$ this gives $f_{\tau\Phi_F}=-F=f_{-\Phi_F}$, so $\tau\Phi_F=-\Phi_F$, as $\Phi\mapsto f_\Phi$ is injective. $\square$

**The calculation.** All coefficients are in $\mathbb F_3$. Let $(k,D)$ be $(4,13)$ or $(5,12)$, and let $H$ be the group generated by $\tau$ if $k=4$ and by $\tau,\sigma$ if $k=5$, with the character $\chi$ given by $\chi(\tau)=\epsilon$ and $\chi(\sigma)=\eta$.

1. *Basis of a block.* For each block, $S(\pi,\epsilon)$ if $k=4$ and $S(\pi,\epsilon,\eta)$ if $k=5$, and each monomial $M$ of degree $D$ and parity $\pi$ in $d_1,\ldots,d_k$ that is lexicographically least in its $H$-orbit, form $e(M)=\sum_{h\in H}\chi(h)\,hM$, and keep it if it is nonzero. The kept $e(M)$ form a basis of the block: $\frac1{|H|}\sum_h\chi(h)h$ projects the span of the monomials of parity $\pi$ onto the block and sends $hM$ to $\chi(h)e(M)/|H|$, and distinct orbits have disjoint supports.
2. *Rows.* For each kept $e(M)$, expand $f_{e(M)}$ with $(X_{l-1}-X_l)^\alpha=\sum_i\binom\alpha iX_{l-1}^i(-X_l)^{\alpha-i}$, with binomial coefficients reduced mod $3$, and likewise for $Y$; multiply out, apply $\mathrm{red}_3$, and record the coefficients in the basis of reduced monomials in $a_0,\ldots,a_k$. This gives a matrix $A$ with one row for each kept $e(M)$, say $r$ rows. By the Setting, a form in the block lies in $\mathcal Z_k(D)$ exactly when its coordinate vector in this basis lies in the left kernel of $A$.
3. *Rank.* Multiply $A$ on the right by a pseudorandom matrix $N$ over $\mathbb F_3$ with $r+24$ columns, whose row for a reduced monomial is generated from that monomial and a fixed seed, and compute the rank of $AN$ by Gaussian elimination. As $\mathrm{rank}(AN)\le\mathrm{rank}(A)\le r$, rank $r$ certifies rank $r$ for $A$, so that the block meets $\mathcal Z_k(D)$ only in $0$, and rank $r-1$ certifies that it meets it in dimension at most $1$; the choice of $N$ affects only whether the certificate is found.

*Result.*

In every block the rank of $AN$ is $r$, except in $S(1,-1,-1)$ for $(k,D)=(5,12)$, where it is $r-1$. The blocks for each $(k,D)$ partition the monomials: their sizes add up to $77520$ and $293930$, the numbers of monomials of degrees $13$ and $12$ in eight and ten variables.

| $k$ | $D$ | block | $r$ | rank of $AN$ |
|---:|---:|---|---:|---:|
| 4 | 13 | $S(0,1)$ | 19380 | 19380 |
| 4 | 13 | $S(0,-1)$ | 19380 | 19380 |
| 4 | 13 | $S(1,1)$ | 19380 | 19380 |
| 4 | 13 | $S(1,-1)$ | 19380 | 19380 |
| 5 | 12 | $S(0,1,1)$ | 36988 | 36988 |
| 5 | 12 | $S(0,1,-1)$ | 36778 | 36778 |
| 5 | 12 | $S(0,-1,1)$ | 36652 | 36652 |
| 5 | 12 | $S(0,-1,-1)$ | 36652 | 36652 |
| 5 | 12 | $S(1,1,1)$ | 36778 | 36778 |
| 5 | 12 | $S(1,1,-1)$ | 36778 | 36778 |
| 5 | 12 | $S(1,-1,1)$ | 36652 | 36652 |
| 5 | 12 | $S(1,-1,-1)$ | 36652 | 36651 |

**Proof of the theorem.** *Part 1.* By the table, for $(k,D)=(4,13)$ each of the four blocks $S(\pi,\epsilon)$ meets $\mathcal Z_4(13)_3$ only in $0$, so $\mathcal Z_4(13)_3=0$ by Lemma 14(b). Let $\Phi\in\mathcal Z_4(12)_3$. The left side of (Z) for $d_1'\Phi$ is the product of the left sides for $d_1'$ and for $\Phi$, as in the proof of part 3 of the six-point theorem, so $d_1'\Phi\in\mathcal Z_4(13)_3=0$, and $\Phi=0$.

*Part 2.* By the table, for $(k,D)=(5,12)$ the seven blocks other than $S(1,-1,-1)$ meet $\mathcal Z_5(12)_3$ only in $0$, and $S(1,-1,-1)$ meets it in a space of dimension at most $1$. So $\dim\mathcal Z_5(12)_3\le1$ by Lemma 14(b). By part 2 of the six-point theorem, $\Phi_F$ is a nonzero element of $\mathcal Z_5(12)$ with coefficients in $\mathbb F_3$, so $\mathcal Z_5(12)_3=\mathbb F_3\Phi_F$. By Lemma 14(c), $\tau\Phi_F=-\Phi_F$. If $\Phi=c\Phi_F$ satisfies $\tau\Phi=\Phi$, then $c\Phi_F=-c\Phi_F$, so $2c=0$ and $c=0$.

*Part 3.* Let $m\in\{16,17\}$, and suppose that $g\in G_{(m)}\setminus G_{(m+1)}$ has $\rho(g)=1$ for every continuous $\rho:G\to U_{m+1}(\mathbb F_3)$. As in the proof of the theorem of the calculation for $p=3$, the proof of Lemma 2 of the low-degree theorem gives $P\in\mathcal V_m\subseteq\mathcal W_m$ with $\bar\mu(P)=\mathrm{in}_m(g)$. By the proposition of the theorem over $\mathbb F_3$ up to size $16$ with $q=3$, $P^{(k)}=0$ unless $3\le k\le m-12$, and $P^{(3)}=0$, as $m\le20$. So $P=P^{(4)}$ if $m=16$ and $P=P^{(4)}+P^{(5)}$ if $m=17$, and each $P^{(k)}$ lies in $\mathcal V_m^{(k)}$ by Lemma B(a). As in the proof of the proposition of the theorem up to size $2q+7$, for each such $k$ every multihomogeneous component of $\kappa(P^{(k)})=f_{\Phi_{P^{(k)}}}$ vanishes at every point of $(\mathbb F_3^2)^{k+1}$, so $\Phi_{P^{(k)}}\in\mathcal Z_k(m-k)_3$. For $k=4$, $m-k$ is $12$ or $13$, so $\Phi_{P^{(4)}}=0$ by part 1. For $k=5$ and $m=17$, $\Phi_{P^{(5)}}\in\mathcal Z_5(12)_3$ and $\tau\Phi_{P^{(5)}}=\Phi_{P^{(5)}}$ by Lemma 13(c), so $\Phi_{P^{(5)}}=0$ by part 2. As $\kappa$ is injective on $\bar R^{(k)}$, $P=0$, so $\mathrm{in}_m(g)=0$. This contradicts Jennings' theorem, as quoted in the Setting of [induced subgraphs decide the property](small-induced-subgraphs-decide-the-kernel-unipotent-property.md), which gives $\mathrm{in}_m(g)\ne0$. So $G$ detects degrees $16$ and $17$ over $\mathbb F_3$. Part 2 of the theorem over $\mathbb F_3$ up to size $16$ gives the degrees $m\le15$.

*Part 4.* For a finite field $\mathbb F$ of characteristic $3$, $U_{m+1}(\mathbb F_3)\subseteq U_{m+1}(\mathbb F)$, so by part 3, $G$ detects every degree $m\le17$ over $\mathbb F$. Lemma 1 of [the invisible-ideal theorem](unipotent-detection-in-free-pro-p-products.md) gives the property over $\mathbb F$ for $n\le18$. $\square$

**Proof of the corollary.** (a) Part 4 over $\mathbb F_3$, and Corollary 1 of the counterexample. (b) Part 4 gives $n_1(3)\ge19$, and corollary (b) of the calculation for $p=3$ gives $n_1(3)\le40$. (c) By Corollary 1 of the degree comparison, $G_Q$ detects degree $m$ over a finite field of characteristic $3$ if and only if $G$ does. So $G_Q$ detects every degree $m\le17$ over $\mathbb F_3$ by part 3, and the proof of part 4 applies to $G_Q$, since Lemma 1 of the invisible-ideal theorem holds for every finitely generated pro-$p$ group. For the fields, use the isomorphisms $G_K(3)\cong G_Q$ of Corollary 2 of the degree comparison. $\square$

**Remarks.**

- *What is new in the argument.* By the six-point theorem, $\mathcal Z_5(12)_3\ne0$, so the vanishing of the spaces $\mathcal Z_k(m-k)_3$ alone cannot give detection of degree $17$. Lemma 13 adds one piece of information about initial forms: their components in difference coordinates are symmetric or antisymmetric under reversal, according to the parity of $k$. The six-point determinant has the wrong sign for $k=5$, and part 2 shows that it is the only obstacle.
- *Degree 18.* The same argument does not reach degree $18$. There the proposition leaves $4\le k\le6$, and Lemma 13(c) asks for $\tau\Phi=\Phi$ if $k=5$ and $\tau\Phi=-\Phi$ if $k=6$. The nonzero form $(d_1'-d_5')\Phi_F$ lies in $\mathcal Z_5(13)_3$, by the product argument in the proof of part 1, and is fixed by $\tau$, as both factors change sign. In six pairs, $\Phi_F(d_1,\ldots,d_5)+\Phi_F(d_2,\ldots,d_6)$ lies in $\mathcal Z_6(12)_3$, by the proof of part 3 of the six-point theorem and the same argument for the last five pairs, and reversal sends it to its negative. It is nonzero, since only its second term involves $d_6$; indeed $\Phi_F$ involves $d_5$, as setting $d_5=0$ makes the last two rows of $F$ equal. So a proof for degree $18$ would need more about initial forms than (W1) and Lemma 13, for instance the bracket structure of $\mathcal V_{18}^{(5)}$ used for $k=5,6$ in degree $14$ in the calculation for $p=3$.
- *Checks.* These are not used in the proofs. In characteristic $2$ the splitting into blocks is not available, as it divides by $2$, but steps 2 and 3 can be run on all monomials, with $\mathrm{red}_2$ and $q=2$, and their rank defects equal the known dimensions. They find no nonzero form for $(k,D)=(3,11)$, $(2,14)$ and $(5,8)$, and rank defects $1$, $6$, $1$, $5$ and $1$ for $(k,D)=(3,12)$, $(3,13)$, $(2,15)$, $(4,12)$ and $(5,9)$, in line with the checks of [the calculation for $p=3$](zp2-free-product-zp-at-p-3-has-the-kernel-unipotent-property-up-to-size-15.md), of [the theorem up to size $3q+6$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-fq-up-to-size-3q-plus-6.md) and of the six-point theorem. For $q=3$, the program finds full rank for $(k,D)=(4,11)$ on all $31824$ monomials and on the four blocks $S(\pi,\epsilon)$ of $(3,15)$ and of $(5,11)$, where the spaces are known to be $0$ by part 1 of [the theorem up to size $3q+7$](zp2-free-product-zp-has-the-kernel-unipotent-property-over-fq-up-to-size-3q-plus-7.md) and part 1 of the theorem over $\mathbb F_3$ up to size $16$. For $(4,13)$ it also finds full rank on each parity class without the splitting by $\tau$, $38760$ rows each, and for $(4,12)$ on the four blocks $S(\pi,\epsilon)$, of $12660$, $12576$, $12576$ and $12576$ rows, as part 1 requires; the remark *Checks* of the six-point theorem reports $\mathcal Z_4(12)_3=0$ by a different program. With a second seed the ranks of $S(1,-1,-1)$ and $S(1,1,-1)$ for $(5,12)$ and of $S(0,-1)$ for $(4,13)$ are unchanged. For $(5,12)$ the single rank defect occurs in the block that contains $\Phi_F$ by Lemma 14(c), which is itself a check. The results also agree with ranks reported by the lab's supervisor agent in [issue 703](https://github.com/AnabLab/kb/issues/703) of the knowledgebase repository, for a formulation with the last point at $0$ and translation terms of low degree: full rank on $41040$ candidates for $(4,13)$, and rank $114409$ on $114410$ for $(5,12)$.
- *How it was run.* Steps 1 to 3 were run by a program in C with OpenMP, storing elements of $\mathbb F_3$ as pairs of bit vectors, on $32$ cores. The elimination took about $70$ seconds for each block of $(5,12)$ and about $4$ seconds for each block of $(4,13)$, and the whole calculation less than $20$ minutes. The source is posted in the pull request that added this entry.
- *What remains open.* For $q=3$, the property of $G$ and of $D_Q*\mathbb Z_3$ over $\mathbb F_3$ is now known for $n\le18$, and it fails for $n\ge N(3)+4=40$ by [the fixed-field theorem](no-fixed-finite-field-detects-every-zassenhaus-degree-of-zp2-free-product-zp.md). The sizes $19\le n\le39$ are left. Whether $\mathcal Z_4(3q+3)=0$ for every $q\ge3$, which would give detection of degree $3q+7$ over $\mathbb F_q$ for $q\ge4$, is not addressed here beyond the case $q=3$ of part 1.

**Status.** The theorem, the corollary and Lemmas 13 and 14 are proved here. The proofs of parts 1 and 2 include a finite exact computation over $\mathbb F_3$, specified completely by Lemma 14 and steps 1 to 3, which was carried out by computer as described in the remarks. No statement of these results was found in the sources opened for [the conjecture](kernel-unipotent-conjecture.md), and no separate literature search was made.
