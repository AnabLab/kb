---
title: Free products D * H with D rank-two Demushkin, q(D) not 2, and any nontrivial H fail the kernel unipotent property
kind: theorem
summary: 'If $D$ is a rank-two Demushkin pro-$p$ group with $q(D)\ne2$ and $H\ne1$ is any pro-$p$ group, such as $\mathbb Z/p$, then $D*H$ fails the kernel $n$-unipotent property over $\mathbb F_q$ for all $n\ge(q+1)(q^2-q+3)+4$, and $+3$ if $p=2$, as $\mathbb Z_p^2*\mathbb Z_p$ does.'
tags: [pro-p-groups, galois-cohomology]
edges:
  - {to: rank-two-demushkin-free-product-zp-fails-the-kernel-unipotent-property, label: generalizes, note: "Its theorem is the case $q(D)\\ge3$, $H=\\mathbb Z_p$, and the free products in its Corollary 1 are cases of the corollary here."}
  - {to: rank-two-demushkin-free-product-zp-fails-the-kernel-unipotent-property, label: uses, note: "for $q(D)\\ge3$: its Setting, the element $g$ and the vanishing of Step 3, and the representations of Step 2"}
  - {to: no-fixed-finite-field-detects-every-zassenhaus-degree-of-zp2-free-product-zp, label: uses, note: "for $q(D)=0$: the element of Step C and its vanishing over $\\mathbb F_q$; in both cases the polynomial $\\Phi_{m-2}$ of Step B and its factor $\\delta(r_\\infty,d_1)=-d_1'$"}
  - {to: kernel-unipotent-conjecture-fails-for-zp2-free-product-zp, label: uses, note: "Step 1 (every continuous map to $U_{m+1}(k)$ kills the $(m+1)$th term), the decoupled representations of Step 2, formula (1), Step 4(a), and the field-size argument in the last paragraph of Step 6"}
  - {to: polynomial-factors-double-the-unipotent-detection-range, label: uses, note: "only for the positive range $n\\le2q+2$ for $D*\\mathbb Z/2$ in the remark on ranges"}
---

**Setting.** Fix a prime $p$. By the Setting of [the case $H=\mathbb Z_p$](rank-two-demushkin-free-product-zp-fails-the-kernel-unipotent-property.md), every rank-two Demushkin pro-$p$ group $D$ with invariant $q(D)\ne2$ is isomorphic to
$$D_Q=\langle x,y\mid x^Q[x,y]=1\rangle_{\text{pro-}p}$$
with $Q=q(D)$ a power of $p$ with $Q\ge3$, or, if $q(D)=0$, to $D_0=\mathbb Z_p^2=\langle x,y\mid[x,y]=1\rangle_{\text{pro-}p}$. Here $[u,v]=u^{-1}v^{-1}uv$. For $p$ odd this is every rank-two Demushkin group. Write $H_{(n)}$ for the $p$-Zassenhaus filtration of a pro-$p$ group $H$. As in [no fixed finite field detects every Zassenhaus degree](no-fixed-finite-field-detects-every-zassenhaus-degree-of-zp2-free-product-zp.md), for a power $q$ of $p$, $H$ has the *kernel $n$-unipotent property over $\mathbb F_q$* if $H_{(n)}=\bigcap_\rho\ker\rho$ over all continuous $\rho:H\to U_n(\mathbb F_q)$. For $q=p$ this is the equality in Mináč and Tân's [conjecture](kernel-unipotent-conjecture.md). Put
$$N(q)=(q+1)(q^2-q+3),\qquad n_0(q)=N(q)+3\ \text{if }p=2,\qquad n_0(q)=N(q)+4\ \text{if }p\text{ is odd},$$
so $n_0(2)=18$ and $n_0(3)=40$.

**Theorem.** This is proved here. Let $D$ be a rank-two Demushkin pro-$p$ group with $q(D)\ne2$, let $H\ne1$ be any pro-$p$ group, and let $q$ be a power of $p$. For every $n\ge n_0(q)$ there is $g'\in(D*H)_{(n-1)}$ with $g'\notin(D*H)_{(n)}$ and $\rho(g')=1$ for every continuous $\rho:D*H\to U_n(\mathbb F_q)$. So $D*H$ fails the kernel $n$-unipotent property over $\mathbb F_q$ for every $n\ge n_0(q)$, and over $\mathbb F_p$ for every $n\ge n_0(p)$.

If $H$ has a continuous surjection onto $\mathbb Z_p$, this is Corollary 1 of [the case $H=\mathbb Z_p$](rank-two-demushkin-free-product-zp-fails-the-kernel-unipotent-property.md). The new cases are the $H$ without one, for instance every nontrivial finite $p$-group, and $\mathbb Z/2$ at $p=2$, which is one of the factor types in [the theorem on free products of Demushkin and free groups](kernel-unipotent-property-for-free-products-of-demushkin-and-free-groups.md).

**Corollary (finite free products).** This is proved here. Let $G=G_1*\cdots*G_r$ be a free pro-$p$ product of finitely many pro-$p$ groups, with $G_1$ a rank-two Demushkin group with $q(G_1)\ne2$ and $G_i\ne1$ for some $i\ge2$. Then for every power $q$ of $p$, $G$ fails the kernel $n$-unipotent property over $\mathbb F_q$ for every $n\ge n_0(q)$.

*Proof.* By the universal property, $G\cong G_1*H$ with $H=G_2*\cdots*G_r$. The homomorphism $H\to G_i$ that is the identity on $G_i$ and trivial on the other factors is onto, so $H\ne1$, and the theorem applies. $\square$

**Proof of the theorem.** Throughout, $k$ is a finite field of characteristic $p$. Fix $n\ge n_0(q)$ and put $m=n-1$. Identify $D$ with $D_Q$, $Q=q(D)$, and let
$$G=D_Q*\mathbb Z_p=\langle x,y,z\mid r\rangle_{\text{pro-}p},\qquad r=[x,y]\text{ if }Q=0,\quad r=x^Q[x,y]\text{ if }Q\ge3.$$
For a continuous $\rho:G\to U_{m+1}(k)$ use the superdiagonal vectors $u_j=(\alpha_j,\beta_j,\gamma_j)$ and $\pi_j=(\alpha_j,\beta_j)$ of Step 2 of [the counterexample](kernel-unipotent-conjecture-fails-for-zp2-free-product-zp.md), the free algebra $R=\mathbb F_p\langle X,Y,Z\rangle$, the pairing $\langle h,u\rangle$, and the maps $\kappa$ and $\kappa_{p_1,p_2}$ of its Steps 3 and 4. Let $\Phi_{m-2}\in\mathbb F_p[d_1,d_2]$ be the polynomial of degree $m-2$ defined after (B3) in Step B of [the fixed-field entry](no-fixed-finite-field-detects-every-zassenhaus-degree-of-zp2-free-product-zp.md), where it is written $\Phi_D$ with $D=m-2$.

Let $g\in G$ be the element built from the coefficients of $\Phi_{m-2}$: the element of Step C of the fixed-field entry if $Q=0$, and the element of Step 3 of [the case $H=\mathbb Z_p$](rank-two-demushkin-free-product-zp-fails-the-kernel-unipotent-property.md) if $Q\ge3$. Those entries prove the following three facts.

- (F1) $g\in G_{(m)}=G_{(n-1)}$, and $\rho(g)=1$ for every continuous $\rho:G\to U_n(\mathbb F_q)$ (Step C there if $Q=0$; Step 3 there if $Q\ge3$).
- (F2) There is $h\in R_m$, each of whose words has exactly two letters $Z$, such that $\rho(g)=1+\langle h,u\rangle E_{1,m+1}$ for every $k$ and every continuous $\rho:G\to U_{m+1}(k)$, and $\kappa(h)=\Phi_{m-2}(a_0-a_1,a_1-a_2)$. This is formula (1) with (2) of the counterexample, which Step C of the fixed-field entry and Step 3 of the case $H=\mathbb Z_p$ establish for $g$.
- (F3) For $1\le p_1<p_2\le m$ and $v_0,v_1,v_2\in k^2$ there is a continuous $\rho:G\to U_{m+1}(k)$ with $\rho(z)=1+E_{p_1,p_1+1}+E_{p_2,p_2+1}$, $\pi_j=v_l$ for $j\in J_l$, and $\pi_{p_1}=\pi_{p_2}=0$, where $J_0=[1,p_1-1]$, $J_1=[p_1+1,p_2-1]$ and $J_2=[p_2+1,m]$. For $Q=0$ this is the decoupled representation of Step 2 of the counterexample, and for $Q\ge3$ the representation of Step 2 of the case $H=\mathbb Z_p$. As $\gamma_j\ne0$ only for $j\in\{p_1,p_2\}$, Step 4(a) of the counterexample, with all $\lambda_j=1$, gives $\langle h,u\rangle=\kappa_{p_1,p_2}(h)(v_0,v_1,v_2)$.

*Step 1: some separated pair of positions is detected.* There are $p_1<p_2$ with $p_2\ge p_1+2$ such that $\kappa_{p_1,p_2}(h)\ne0$.

Recall that $\kappa_{p_1,p_2}(h)$ is the component of $\kappa(h)$ of multidegree $(p_1-1,\,p_2-p_1-1,\,m-p_2)$ in $(a_0,a_1,a_2)$, where $a_l=(X_l,Y_l)$. Each multidegree $(i,j,l)$ with $i+j+l=m-2$ comes from exactly one pair, $p_1=i+1$ and $p_2=i+j+2$, so $\kappa(h)=\sum_{p_1<p_2}\kappa_{p_1,p_2}(h)$. Suppose that $\kappa_{p_1,p_2}(h)=0$ whenever $p_2\ge p_1+2$. Then $\kappa(h)$ is the sum of the components with $p_2=p_1+1$, which have degree $0$ in $a_1$. So $\kappa(h)$ does not involve $X_1,Y_1$, and substituting $a_1=a_0$ does not change it:
$$\Phi_{m-2}(a_0-a_1,\,a_1-a_2)=\Phi_{m-2}(0,\,a_0-a_2)\quad\text{in }\mathbb F_p[a_0,a_1,a_2].$$
Substituting $a_0=d_1+d_2$, $a_1=d_2$ and $a_2=0$ gives $\Phi_{m-2}(d_1,d_2)=\Phi_{m-2}(0,d_1+d_2)$ in $\mathbb F_p[d_1,d_2]$. Now $\Phi_{m-2}$ is a multiple of $\Psi_q$, and one factor of $\Psi_q$ is $\delta(r_\infty,d_1)$ with $r_\infty=(0,1)$, which is $0\cdot d_1''-1\cdot d_1'=-d_1'$. So $\Phi_{m-2}$ vanishes when $d_1=0$, and $\Phi_{m-2}(0,d_1+d_2)=0$. Hence $\Phi_{m-2}=0$, contradicting the statement after (B3) that $\Phi_{m-2}$ is nonzero.

*Step 2: a detecting representation with $\rho_0(z)^p=1$.* There are a finite field $k$ of characteristic $p$ and a continuous $\rho_0:G\to U_n(k)$ with $\rho_0(g)\ne1$ and $\rho_0(z)^p=1$.

Take $p_1<p_2$ as in Step 1. The polynomial $\kappa_{p_1,p_2}(h)$ is homogeneous of degree $m-2$, so its degree in each of the six variables is at most $m-2$. Let $k$ have more than $m-2$ elements. As in the last paragraph of Step 6 of the counterexample, a nonzero polynomial of degree less than $|k|$ in each variable does not vanish on all of $k^6$. So $\kappa_{p_1,p_2}(h)(v_0,v_1,v_2)\ne0$ for some $v_0,v_1,v_2\in k^2$. Let $\rho_0$ be the representation of (F3) for these data. Then $\langle h,u\rangle\ne0$, and $\rho_0(g)\ne1$ by (F2).

Put $C=E_{p_1,p_1+1}+E_{p_2,p_2+1}$, so $\rho_0(z)=1+C$. As $E_{a,b}E_{c,d}$ is $E_{a,d}$ if $b=c$ and $0$ otherwise, $E_{p_1,p_1+1}^2=E_{p_2,p_2+1}^2=0$, and $E_{p_1,p_1+1}E_{p_2,p_2+1}=0$ because $p_1+1\ne p_2$, and $E_{p_2,p_2+1}E_{p_1,p_1+1}=0$ because $p_2+1\ne p_1$. So $C^2=0$. As $1$ and $C$ commute and $p=0$ in $k$, $\rho_0(z)^p=(1+C)^p=1+C^p=1$.

*Step 3: the element of $D*H$.* A nontrivial pro-$p$ group has a proper open normal subgroup, and the quotient is a nontrivial finite $p$-group, which has a normal subgroup of index $p$. So there is a continuous surjection $\psi:H\to\langle c\rangle\cong\mathbb Z/p$. Choose $t\in H$ with $\psi(t)=c$. As $\mathbb Z_p$ is free pro-$p$ on $z$, the universal property of free pro-$p$ products gives continuous homomorphisms $\sigma:G\to D_Q*H$, the identity on $D_Q$ with $\sigma(z)=t$, and $\tau:D_Q*H\to D_Q*\langle c\rangle$, the identity on $D_Q$ and $\psi$ on $H$. Put $g'=\sigma(g)$.

Continuous homomorphisms map each term of the $p$-Zassenhaus filtration into the corresponding term, so $g'\in(D_Q*H)_{(n-1)}$ by (F1). For every continuous $\rho:D_Q*H\to U_n(\mathbb F_q)$, the composite $\rho\sigma$ is a continuous homomorphism $G\to U_n(\mathbb F_q)$, so $\rho(g')=\rho\sigma(g)=1$ by (F1).

Let $\rho_0$ be as in Step 2. Since $\rho_0(z)^p=1$, there is a continuous $\rho_1:D_Q*\langle c\rangle\to U_n(k)$ that agrees with $\rho_0$ on $D_Q$ and sends $c$ to $\rho_0(z)$. The continuous homomorphisms $\rho_1\tau\sigma$ and $\rho_0$ agree on $x$, $y$ and $z$, which topologically generate $G$, so they are equal. Hence $(\rho_1\tau)(g')=\rho_0(g)\ne1$. By Step 1 of the counterexample, the continuous homomorphism $\rho_1\tau:D_Q*H\to U_n(k)$ kills $(D_Q*H)_{(n)}$, so $g'\notin(D_Q*H)_{(n)}$. $\square$

**Remarks.**

- *Why the positions must be separated at $p=2$.* For an arbitrary pair, the detecting representation of the case $H=\mathbb Z_p$ has $\rho(z)=1+C$ with $C^2=E_{p_1,p_2+1}$ when $p_2=p_1+1$. For odd $p$ then still $C^3=0$, so $\rho(z)^p=1$. For $p=2$, $\rho(z)$ has order $4$ and does not factor through $\mathbb Z/2$, which is why Step 1 is needed. Step 1 uses only that $d_1'$ divides $\Phi_{m-2}$.
- *Ranges for $D*\mathbb Z/2$.* At $p=2$, the [polynomial factor theorem](polynomial-factors-double-the-unipotent-detection-range.md) allows both $D$ with $q(D)\ne2$ and $\mathbb Z/2$ as factors, so $D*\mathbb Z/2$ has the kernel $n$-unipotent property over $\mathbb F_q$ for $n\le2q+2$. Over $\mathbb F_2$ it therefore holds for $n\le6$ and fails for $n\ge18$. The sizes $7\le n\le17$ are not decided here; [the calculation for $\mathbb Z_2^2*\mathbb Z/2$](zp2-free-product-c2-has-the-kernel-unipotent-property-exactly-up-to-size-17.md) gives the property for all of them, so over $\mathbb F_2$ the answer is exactly $n\le17$ for every such $D$. For $D*\mathbb Z_2$ the exact answer over $\mathbb F_2$ is $n\le17$, by [the dyadic calculation](zp2-free-product-zp-at-p-2-has-the-kernel-unipotent-property-exactly-up-to-size-17.md) and [the comparison theorem](unipotent-detection-is-the-same-for-all-rank-two-demushkin-factors-with-q-not-2.md), but that calculation is for the graded algebra of $\mathbb Z_2^2*\mathbb Z_2$ and is not transferred to $D*\mathbb Z/2$ here.
- *Galois groups.* No field is claimed here whose maximal pro-$p$ Galois group is one of the new groups $D*H$.

**Status.** The theorem and corollary are proved here from the linked entries on `main`. No statement of them was found in the sources opened for [the conjecture](kernel-unipotent-conjecture.md), and no separate literature search was made.
